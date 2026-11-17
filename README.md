# VokeProxy

Proxy local para provedores compatíveis com a API OpenAI, acompanhado de um painel desktop para gerenciar credenciais, modelos e solicitações.

## Download

Baixe `VokeProxy.exe` na página de [Releases](https://github.com/ViniACardozo/VokeProxy/releases/latest). O executável inclui o runtime necessário e não exige instalação de Node.js ou Go. No Windows 10/11 x64, execute o arquivo e abra o painel pela janela do aplicativo. O Microsoft Edge WebView2 Runtime é necessário para a interface desktop.

As credenciais e configurações são gravadas na pasta `data` ao lado do executável. Se essa pasta não puder ser criada, o aplicativo usa `%LOCALAPPDATA%\VokeProxy\data`.

## Desenvolvimento

Requisitos para compilar o executável no Windows x64:

- Go 1.25 ou superior
- PowerShell 5.1
- `rsrc` instalado com `go install github.com/akavel/rsrc@v0.10.2`
- Acesso à internet na primeira build para baixar o runtime oficial Node.js 22.14.0 e dependências Go

Compile a partir da raiz do repositório:

```powershell
./build.ps1
```

O executável é escrito em `release-exe/VokeProxy.exe` e também copiado para `VokeProxy.exe` na raiz quando o arquivo não está em uso. O script valida o SHA-256 do runtime Node antes de incorporá-lo.

Para rodar o backend diretamente durante o desenvolvimento, instale Node.js 22 ou superior e execute:

```powershell
$env:VOKE_FARM_KEEPER = "0"
node server.cjs
```

O backend atende em `http://127.0.0.1:8899` por padrão. Use `VOKE_PORT` para selecionar outra porta e `VOKE_DATA_DIR` para apontar os dados locais para outra pasta.

## Testes

Os testes de gateway usam apenas credenciais e um serviço upstream simulados em diretórios temporários:

```powershell
node --test build/gateway.test.cjs
```

## Publicação

O código-fonte fica no GitHub. Os executáveis são distribuídos como anexos de Releases e não são armazenados no histórico Git.
