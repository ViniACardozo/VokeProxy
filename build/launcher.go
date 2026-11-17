package main

import (
	"archive/zip"
	"bytes"
	"crypto/sha256"
	_ "embed"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"io"
	"log"
	"net"
	"net/http"
	"os"
	"os/exec"
	"os/signal"
	"path/filepath"
	"strconv"
	"strings"
	"syscall"
	"time"
)

//go:embed payload.zip
var payload []byte

func extractRuntime() (string, error) {
	cache, err := os.UserCacheDir()
	if err != nil {
		return "", err
	}
	hash := sha256.Sum256(payload)
	parent := filepath.Join(cache, "VokeProxy", "runtime")
	root := filepath.Join(parent, hex.EncodeToString(hash[:]))
	if _, err := os.Stat(filepath.Join(root, ".ready")); err == nil {
		return root, nil
	}
	if err := os.MkdirAll(parent, 0700); err != nil {
		return "", err
	}
	tmp, err := os.MkdirTemp(parent, "extract-")
	if err != nil {
		return "", err
	}
	defer os.RemoveAll(tmp)
	archive, err := zip.NewReader(bytes.NewReader(payload), int64(len(payload)))
	if err != nil {
		return "", err
	}
	for _, file := range archive.File {
		name := filepath.FromSlash(file.Name)
		if !filepath.IsLocal(name) {
			return "", fmt.Errorf("caminho invalido no pacote: %s", file.Name)
		}
		target := filepath.Join(tmp, name)
		if file.FileInfo().IsDir() {
			err = os.MkdirAll(target, 0700)
		} else {
			err = os.MkdirAll(filepath.Dir(target), 0700)
			if err == nil {
				var source io.ReadCloser
				source, err = file.Open()
				if err == nil {
					var destination *os.File
					destination, err = os.Create(target)
					if err == nil {
						_, err = io.Copy(destination, source)
						closeErr := destination.Close()
						if err == nil {
							err = closeErr
						}
					}
					source.Close()
				}
			}
		}
		if err != nil {
			return "", err
		}
	}
	if err := os.WriteFile(filepath.Join(tmp, ".ready"), nil, 0600); err != nil {
		return "", err
	}
	if err := os.Rename(tmp, root); err != nil {
		if _, readyErr := os.Stat(filepath.Join(root, ".ready")); readyErr != nil {
			return "", err
		}
	}
	return root, nil
}

func healthy(base string) bool {
	client := http.Client{Timeout: time.Second, Transport: &http.Transport{Proxy: nil}, CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	defer client.CloseIdleConnections()
	response, err := client.Get(base + "/health")
	if err != nil {
		return false
	}
	defer response.Body.Close()
	var health struct{ Status, Service string }
	return response.StatusCode == 200 && json.NewDecoder(io.LimitReader(response.Body, 4096)).Decode(&health) == nil && health.Status == "ok" && health.Service == "VokeProxy"
}

func writableData(directory string) error {
	if err := os.MkdirAll(directory, 0700); err != nil {
		return err
	}
	probe, err := os.CreateTemp(directory, ".voke-write-test-")
	if err != nil {
		return err
	}
	name := probe.Name()
	probe.Close()
	return os.Remove(name)
}

func runBackend(readyCallback func(base, data string), stop <-chan struct{}) error {
	executable, err := os.Executable()
	if err != nil {
		return err
	}
	root := filepath.Dir(executable)
	data := os.Getenv("VOKE_DATA_DIR")
	if data == "" {
		data = filepath.Join(root, "data")
	} else if data, err = filepath.Abs(data); err != nil {
		return err
	}
	if err := writableData(data); err != nil {
		if os.Getenv("VOKE_DATA_DIR") != "" {
			return fmt.Errorf("sem acesso a pasta de dados %s: %w", data, err)
		}
		cache, cacheErr := os.UserCacheDir()
		if cacheErr != nil {
			return cacheErr
		}
		data = filepath.Join(cache, "VokeProxy", "data")
		if err := writableData(data); err != nil {
			return err
		}
	}
	port := os.Getenv("VOKE_PORT")
	if port == "" {
		port = "8899"
	}
	number, err := strconv.Atoi(port)
	if err != nil || number < 1 || number > 65535 {
		return fmt.Errorf("VOKE_PORT invalida: %s", port)
	}
	listener, err := net.Listen("tcp", "127.0.0.1:"+port)
	if err != nil && os.Getenv("VOKE_PORT") == "" {
		listener, err = net.Listen("tcp", "127.0.0.1:0")
		if err == nil {
			port = strconv.Itoa(listener.Addr().(*net.TCPAddr).Port)
		}
	}
	if err != nil {
		return fmt.Errorf("porta %s ocupada por outro programa: %w", port, err)
	}
	listener.Close()
	base := "http://127.0.0.1:" + port
	fmt.Println("VokeProxy: preparando runtime e painel...")
	runtime, err := extractRuntime()
	if err != nil {
		return fmt.Errorf("falha ao extrair runtime: %w", err)
	}
	signals := make(chan os.Signal, 1)
	signal.Notify(signals, os.Interrupt, syscall.SIGTERM)
	defer signal.Stop(signals)
	cmd := exec.Command(filepath.Join(runtime, "node.exe"), filepath.Join(runtime, "server.cjs"))
	cmd.Dir = root
	cmd.Stdout, cmd.Stderr = os.Stdout, os.Stderr
	cmd.SysProcAttr = &syscall.SysProcAttr{HideWindow: true}
	cmd.Env = os.Environ()
	keeper := os.Getenv("VOKE_FARM_KEEPER")
	if keeper == "" {
		keeper = "1"
	}
	for _, value := range []string{"VOKE_DATA_DIR=" + data, "VOKE_ADMIN_HTML=" + filepath.Join(runtime, "admin", "dashboard.html"), "VOKE_PORT=" + port, "VOKE_PARENT_PID=" + strconv.Itoa(os.Getpid()), "VOKE_FARM_KEEPER=" + keeper, "VOKE_BIND=127.0.0.1"} {
		name := strings.SplitN(value, "=", 2)[0] + "="
		filtered := cmd.Env[:0]
		for _, existing := range cmd.Env {
			if !strings.HasPrefix(strings.ToUpper(existing), name) {
				filtered = append(filtered, existing)
			}
		}
		cmd.Env = append(filtered, value)
	}
	input, err := cmd.StdinPipe()
	if err != nil {
		return err
	}
	if err := cmd.Start(); err != nil {
		input.Close()
		return err
	}
	wait := make(chan error, 1)
	go func() { wait <- cmd.Wait() }()
	defer func() {
		_, _ = io.WriteString(input, "shutdown\n")
		input.Close()
		select {
		case <-wait:
		case <-time.After(5 * time.Second):
			_ = cmd.Process.Kill()
			<-wait
		}
	}()
	deadline := time.NewTimer(30 * time.Second)
	defer deadline.Stop()
	tick := time.NewTicker(250 * time.Millisecond)
	defer tick.Stop()
	ready := false
	for !ready {
		select {
		case <-signals:
			return nil
		case <-stop:
			return nil
		case err := <-wait:
			wait <- err
			return fmt.Errorf("servidor encerrou antes de abrir o painel: %v", err)
		case <-deadline.C:
			return fmt.Errorf("servidor nao ficou pronto em 30 segundos")
		case <-tick.C:
			ready = healthy(base)
		}
	}
	fmt.Printf("Painel: %s/admin\nDados: %s\nUse Ctrl+C para encerrar.\n", base, data)
	readyCallback(base, data)
	select {
	case <-signals:
		return nil
	case <-stop:
		return nil
	case err := <-wait:
		wait <- err
		return fmt.Errorf("servidor local encerrou inesperadamente: %v", err)
	}
}

func main() {
	var err error
	if os.Getenv("VOKE_HEADLESS") == "1" {
		err = runBackend(func(base, data string) {}, make(chan struct{}))
	} else {
		err = runDesktop()
	}
	if err != nil {
		log.Printf("VokeProxy: %v", err)
		if os.Getenv("VOKE_HEADLESS") != "1" {
			showError(err.Error())
		}
		os.Exit(1)
	}
}
