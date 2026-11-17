package main

import (
	"context"
	_ "embed"
	"encoding/json"
	"fmt"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"runtime"
	"sync"
	"sync/atomic"
	"syscall"
	"time"
	"unsafe"

	"github.com/energye/systray"
	"github.com/wailsapp/wails/v2"
	"github.com/wailsapp/wails/v2/pkg/options"
	"github.com/wailsapp/wails/v2/pkg/options/assetserver"
	"github.com/wailsapp/wails/v2/pkg/options/windows"
	wailsruntime "github.com/wailsapp/wails/v2/pkg/runtime"
	win32 "golang.org/x/sys/windows"
)

//go:embed voke.ico
var appIcon []byte

//go:embed voke-logo.png
var appLogo []byte

//go:embed desktop.html
var desktopHTML []byte

type desktopState struct {
	Panel string `json:"panel"`
	Base  string `json:"base"`
	Data  string `json:"data"`
	Error string `json:"error"`
}

type Desktop struct {
	ctx       context.Context
	mu        sync.RWMutex
	state     desktopState
	stop      chan struct{}
	done      chan struct{}
	stopOnce  sync.Once
	quitting  atomic.Bool
	trayReady atomic.Bool
	trayOnce  sync.Once
}

func (app *Desktop) Show() {
	wailsruntime.WindowShow(app.ctx)
}

func (app *Desktop) Minimize() {
	if app.trayReady.Load() {
		wailsruntime.WindowHide(app.ctx)
	} else {
		wailsruntime.WindowMinimise(app.ctx)
	}
}

func (app *Desktop) Maximize() {
	wailsruntime.WindowToggleMaximise(app.ctx)
}

func (app *Desktop) Quit() {
	app.quitting.Store(true)
	wailsruntime.Quit(app.ctx)
}

func (app *Desktop) startup(ctx context.Context) {
	app.ctx = ctx
	go func() {
		defer close(app.done)
		err := runBackend(func(base, data string) {
			secret, err := os.ReadFile(filepath.Join(data, "admin_secret.txt"))
			app.mu.Lock()
			defer app.mu.Unlock()
			if err != nil {
				app.state.Error = fmt.Sprintf("Nao foi possivel ler a senha local: %v", err)
				return
			}
			app.state = desktopState{Panel: base + "/admin#token=" + url.QueryEscape(string(secret)), Base: base, Data: data}
		}, app.stop)
		if err != nil {
			app.mu.Lock()
			app.state.Error = err.Error()
			app.state.Panel = ""
			app.mu.Unlock()
		}
	}()
}

func (app *Desktop) domReady(ctx context.Context) {
	app.trayOnce.Do(func() {
		go func() {
			runtime.LockOSThread()
			defer runtime.UnlockOSThread()
			systray.Run(func() {
				systray.SetIcon(appIcon)
				systray.SetTooltip("VokeProxy | Proxy local em execucao")
				systray.SetOnClick(func(systray.IMenu) { app.Show() })
				systray.SetOnDClick(func(systray.IMenu) { app.Show() })
				systray.AddMenuItem("Abrir VokeProxy", "Restaurar o painel").Click(app.Show)
				systray.AddMenuItem("Minimizar para a bandeja", "Continuar executando em segundo plano").Click(app.Minimize)
				systray.AddSeparator()
				systray.AddMenuItem("Sair", "Encerrar o programa e o proxy local").Click(app.Quit)
				app.trayReady.Store(true)
				if app.quitting.Load() {
					systray.Quit()
				}
			}, func() { app.trayReady.Store(false) })
		}()
	})
	go func() {
		tick := time.NewTicker(200 * time.Millisecond)
		defer tick.Stop()
		for {
			select {
			case <-app.stop:
				return
			case <-tick.C:
				if app.trayReady.Load() && wailsruntime.WindowIsMinimised(ctx) {
					wailsruntime.WindowHide(ctx)
				}
			}
		}
	}()
}

func (app *Desktop) shutdown(context.Context) {
	app.quitting.Store(true)
	app.stopOnce.Do(func() { close(app.stop) })
	if app.trayReady.Load() {
		systray.Quit()
	}
	select {
	case <-app.done:
	case <-time.After(7 * time.Second):
	}
}

func (app *Desktop) serve(w http.ResponseWriter, req *http.Request) {
	w.Header().Set("Cache-Control", "no-store")
	switch req.URL.Path {
	case "/", "/index.html":
		w.Header().Set("Content-Type", "text/html; charset=utf-8")
		_, _ = w.Write(desktopHTML)
	case "/voke-logo.png":
		w.Header().Set("Content-Type", "image/png")
		_, _ = w.Write(appLogo)
	case "/desktop/state":
		w.Header().Set("Content-Type", "application/json")
		app.mu.RLock()
		defer app.mu.RUnlock()
		_ = json.NewEncoder(w).Encode(app.state)
	default:
		http.NotFound(w, req)
	}
}

func runDesktop() error {
	mutex, err := win32.CreateMutex(nil, false, win32.StringToUTF16Ptr("Local\\VokeProxy-Desktop-0ed159dd-88ee-48da-9220-74f65ca02a0c"))
	if mutex != 0 {
		defer win32.CloseHandle(mutex)
	}
	if err == win32.ERROR_ALREADY_EXISTS {
		user32 := syscall.NewLazyDLL("user32.dll")
		class, _ := syscall.UTF16PtrFromString("VokeProxyDesktop")
		for attempt := 0; attempt < 50; attempt++ {
			window, _, _ := user32.NewProc("FindWindowW").Call(uintptr(unsafe.Pointer(class)), 0)
			if window != 0 {
				command := uintptr(5)
				minimized, _, _ := user32.NewProc("IsIconic").Call(window)
				if minimized != 0 {
					command = 9
				}
				user32.NewProc("ShowWindowAsync").Call(window, command)
				user32.NewProc("SetForegroundWindow").Call(window)
				return nil
			}
			time.Sleep(100 * time.Millisecond)
		}
		return fmt.Errorf("VokeProxy ja esta iniciando; aguarde e abra novamente")
	}
	if err != nil {
		return err
	}
	app := &Desktop{stop: make(chan struct{}), done: make(chan struct{})}
	cache, err := os.UserCacheDir()
	if err != nil {
		return err
	}
	return wails.Run(&options.App{
		Title: "VokeProxy", Width: 1280, Height: 840, MinWidth: 800, MinHeight: 560,
		Frameless: true, BackgroundColour: options.NewRGB(24, 24, 27),
		AssetServer: &assetserver.Options{Handler: http.HandlerFunc(app.serve)},
		OnStartup:   app.startup, OnDomReady: app.domReady, OnShutdown: app.shutdown,
		OnBeforeClose: func(context.Context) bool {
			if !app.quitting.Load() && app.trayReady.Load() {
				app.Minimize()
				return true
			}
			return false
		},
		Windows: &windows.Options{Theme: windows.Dark, WindowClassName: "VokeProxyDesktop", WebviewUserDataPath: filepath.Join(cache, "VokeProxy", "webview")},
		Bind:    []interface{}{app},
	})
}

func showError(message string) {
	text, _ := syscall.UTF16PtrFromString(message)
	title, _ := syscall.UTF16PtrFromString("VokeProxy")
	_, _, _ = syscall.NewLazyDLL("user32.dll").NewProc("MessageBoxW").Call(0, uintptr(unsafe.Pointer(text)), uintptr(unsafe.Pointer(title)), 0x10)
}
