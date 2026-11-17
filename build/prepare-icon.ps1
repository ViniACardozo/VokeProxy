$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest
Add-Type -AssemblyName System.Drawing

$sourcePath = Join-Path $PSScriptRoot 'voke-logo.png'
$iconPath = Join-Path $PSScriptRoot 'voke.ico'
$sizes = @(16, 24, 32, 48, 64, 128, 256)
$pngSignature = [byte[]]@(137, 80, 78, 71, 13, 10, 26, 10)
$downloaded = -not (Test-Path -LiteralPath $sourcePath)

if ($downloaded) {
    $previousProtocol = [Net.ServicePointManager]::SecurityProtocol
    $client = New-Object Net.WebClient
    try {
        [Net.ServicePointManager]::SecurityProtocol = $previousProtocol -bor [Net.SecurityProtocolType]::Tls12
        $sourceBytes = $client.DownloadData('https://www.vokeapi.com/voke-logo.png')
    }
    finally {
        $client.Dispose()
        [Net.ServicePointManager]::SecurityProtocol = $previousProtocol
    }
}
else {
    $sourceBytes = [IO.File]::ReadAllBytes($sourcePath)
}

if ($sourceBytes.Length -lt 8) { throw 'Source PNG is empty or truncated.' }
for ($i = 0; $i -lt $pngSignature.Length; $i++) {
    if ($sourceBytes[$i] -ne $pngSignature[$i]) { throw 'Source does not have a valid PNG signature.' }
}

$sourceStream = [IO.MemoryStream]::new($sourceBytes, $false)
$image = $null
$iconStream = $null
$writer = $null
try {
    $image = [Drawing.Image]::FromStream($sourceStream, $false, $true)
    if ($image.RawFormat.Guid -ne [Drawing.Imaging.ImageFormat]::Png.Guid -or
        $image.Width -lt 1 -or $image.Height -lt 1) {
        throw 'Source is not a valid PNG image with positive dimensions.'
    }

    $frames = [Collections.Generic.List[byte[]]]::new()
    foreach ($size in $sizes) {
        $bitmap = [Drawing.Bitmap]::new($size, $size, [Drawing.Imaging.PixelFormat]::Format32bppArgb)
        $graphics = $null
        $frameStream = [IO.MemoryStream]::new()
        try {
            $graphics = [Drawing.Graphics]::FromImage($bitmap)
            $graphics.Clear([Drawing.Color]::FromArgb(255, 245, 246, 248))
            $graphics.CompositingQuality = [Drawing.Drawing2D.CompositingQuality]::HighQuality
            $graphics.InterpolationMode = [Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
            $graphics.SmoothingMode = [Drawing.Drawing2D.SmoothingMode]::HighQuality
            $graphics.PixelOffsetMode = [Drawing.Drawing2D.PixelOffsetMode]::HighQuality

            # Fit the original aspect ratio inside a square with 12.5% padding per side.
            $available = $size * 0.75
            $scale = [Math]::Min($available / $image.Width, $available / $image.Height)
            $width = [single]($image.Width * $scale)
            $height = [single]($image.Height * $scale)
            $destination = [Drawing.RectangleF]::new(($size - $width) / 2, ($size - $height) / 2, $width, $height)
            $sourceRectangle = [Drawing.RectangleF]::new(0, 0, $image.Width, $image.Height)
            $graphics.DrawImage($image, $destination, $sourceRectangle, [Drawing.GraphicsUnit]::Pixel)
            $bitmap.Save($frameStream, [Drawing.Imaging.ImageFormat]::Png)
            $frames.Add($frameStream.ToArray())
        }
        finally {
            if ($null -ne $graphics) { $graphics.Dispose() }
            $bitmap.Dispose()
            $frameStream.Dispose()
        }
    }

    $iconStream = [IO.MemoryStream]::new()
    $writer = [IO.BinaryWriter]::new($iconStream)
    $writer.Write([uint16]0)
    $writer.Write([uint16]1)
    $writer.Write([uint16]$sizes.Count)
    $offset = [uint32](6 + 16 * $sizes.Count)
    for ($i = 0; $i -lt $sizes.Count; $i++) {
        # ICO stores 256-pixel dimensions as zero; entries and offsets are little-endian.
        $dimension = if ($sizes[$i] -eq 256) { 0 } else { $sizes[$i] }
        $writer.Write([byte]$dimension)
        $writer.Write([byte]$dimension)
        $writer.Write([byte]0)
        $writer.Write([byte]0)
        $writer.Write([uint16]1)
        $writer.Write([uint16]32)
        $writer.Write([uint32]$frames[$i].Length)
        $writer.Write($offset)
        $offset += [uint32]$frames[$i].Length
    }
    foreach ($frame in $frames) { $writer.Write([byte[]]$frame) }
    $writer.Flush()
    $iconBytes = $iconStream.ToArray()

    # Read back the directory and decode every embedded PNG before publishing artifacts.
    $validationStream = [IO.MemoryStream]::new($iconBytes, $false)
    $reader = [IO.BinaryReader]::new($validationStream)
    try {
        if ($reader.ReadUInt16() -ne 0 -or $reader.ReadUInt16() -ne 1 -or
            $reader.ReadUInt16() -ne $sizes.Count) { throw 'Invalid ICO header.' }
        $expectedOffset = 6 + 16 * $sizes.Count
        for ($i = 0; $i -lt $sizes.Count; $i++) {
            $dimension = if ($sizes[$i] -eq 256) { 0 } else { $sizes[$i] }
            if ($reader.ReadByte() -ne $dimension -or $reader.ReadByte() -ne $dimension -or
                $reader.ReadByte() -ne 0 -or $reader.ReadByte() -ne 0 -or
                $reader.ReadUInt16() -ne 1 -or $reader.ReadUInt16() -ne 32) {
                throw "Invalid ICO directory entry for $($sizes[$i]) pixels."
            }
            $length = $reader.ReadUInt32()
            $frameOffset = $reader.ReadUInt32()
            if ($length -ne $frames[$i].Length -or $frameOffset -ne $expectedOffset -or
                ([long]$frameOffset + $length) -gt $iconBytes.Length) { throw 'Invalid ICO frame bounds.' }
            for ($j = 0; $j -lt $pngSignature.Length; $j++) {
                if ($iconBytes[$frameOffset + $j] -ne $pngSignature[$j]) { throw 'Invalid ICO PNG signature.' }
            }
            $decodedStream = [IO.MemoryStream]::new($iconBytes, [int]$frameOffset, [int]$length, $false)
            $decoded = $null
            try {
                $decoded = [Drawing.Image]::FromStream($decodedStream, $false, $true)
                if ($decoded.Width -ne $sizes[$i] -or $decoded.Height -ne $sizes[$i] -or
                    $decoded.RawFormat.Guid -ne [Drawing.Imaging.ImageFormat]::Png.Guid) {
                    throw 'Invalid embedded PNG dimensions or format.'
                }
            }
            finally {
                if ($null -ne $decoded) { $decoded.Dispose() }
                $decodedStream.Dispose()
            }
            $expectedOffset += $length
        }
        if ($expectedOffset -ne $iconBytes.Length) { throw 'ICO contains unexpected trailing bytes.' }
    }
    finally { $reader.Dispose() }

    # CreateNew also prevents replacing a source PNG created concurrently.
    if ($downloaded) {
        $output = [IO.File]::Open($sourcePath, [IO.FileMode]::CreateNew, [IO.FileAccess]::Write)
        try { $output.Write($sourceBytes, 0, $sourceBytes.Length) }
        finally { $output.Dispose() }
    }
    [IO.File]::WriteAllBytes($iconPath, $iconBytes)
    Write-Output "Source: $sourcePath ($($image.Width)x$($image.Height), PNG, downloaded=$downloaded)"
    Write-Output "Icon: $iconPath ($($iconBytes.Length) bytes)"
    Write-Output "Sizes: $($sizes -join ', ') pixels; aspect ratio preserved; neutral light background."
    Write-Output 'Validation: PNG source, ICO header, directory, offsets, bounds and all seven PNG frames passed.'
}
finally {
    if ($null -ne $writer) { $writer.Dispose() }
    if ($null -ne $iconStream) { $iconStream.Dispose() }
    if ($null -ne $image) { $image.Dispose() }
    $sourceStream.Dispose()
}
