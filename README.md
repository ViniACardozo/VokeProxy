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

## Publicação web (modo público)

O proxy pode ser publicado 24/7 com contas públicas: qualquer pessoa acessa o site, cria uma conta com e-mail e senha e recebe uma API key no padrão `vk_live_…` para usar em qualquer cliente compatível com a API da OpenAI.

- `GET /` e `GET /playground` — site público (landing, cadastro e painel com chaves, playground, integração e uso)
- `GET /admin` — console administrativo (mantido como antes)
- `POST /api/public/register` e `POST /api/public/login` — criação de conta e sessão (token de 30 dias)
- `GET /api/public/me`, `POST /api/public/keys`, `DELETE /api/public/keys/:id` — gestão das chaves
- `GET /api/public/usage`, `GET /api/public/health`, `GET /api/public/models` — uso, status e catálogo

Os dados públicos ficam em `data/users.json` e o segredo de sessão em `data/session_secret.txt` (gerados automaticamente). Variáveis do modo público:

| Variável | Padrão | Efeito |
| --- | --- | --- |
| `VOKE_PUBLIC=1` | desligado | `/v1` exige API key pública (ou `VOKE_CLIENT_API_KEY`/admin); sem ela, o proxy segue aberto para uso local |
| `PUBLIC_RPM` | `20` | limite de requisições por minuto por conta |
| `PUBLIC_DAY_REQ` | `400` | limite de requisições por dia (UTC) por conta |
| `PUBLIC_DAY_TOKENS` | `4000000` | limite de tokens por dia (input + output) por conta |
| `PUBLIC_MAX_USERS` | `500` | máximo de contas cadastradas |
| `PUBLIC_KEYS_PER_USER` | `5` | máximo de chaves por conta |
| `VOKE_STATE_SECRET` | vazio | segredo que assina as chaves públicas. Definido, cada `vk_live_…` funciona mesmo se o disco (e `users.json`) for limpo — as chaves sobrevivem a deploys; sem ele, as chaves só existem no disco local |

A farm de chaves cria contas nos provedores aceitos pelo upstream (Gmail, iCloud, Yahoo, Hotmail, Outlook, Proton); domínios descartáveis são recusados no cadastro. Configure uma caixa Gmail com IMAP e senha de app:

| Variável | Padrão | Efeito |
| --- | --- | --- |
| `VOKE_GMAIL_USER` | vazio | conta Gmail que recebe os e-mails de confirmação (cada conta usa o alias `usuario+vkXXXX@gmail.com`) |
| `VOKE_GMAIL_APP_PASSWORD` | vazio | senha de app do Gmail (exige 2FA e IMAP ativo) usada para ler o link de confirmação via IMAP |
| `VOKE_EMAIL_DOMAIN` | domínio do `VOKE_GMAIL_USER` | domínio das aliases; use o domínio aceito pela conta base |
| `VOKE_IMAP_HOST` | `imap.gmail.com` | servidor IMAP |

Alternativa às variáveis: crie `data/gmail.json` com `{ "user": "conta@gmail.com", "pass": "senha de app", "domain": "gmail.com" }`. As variáveis de ambiente têm prioridade sobre o arquivo.

Para publicar, o servidor precisa de um host sempre ativo com `VOKE_FARM_KEEPER=1` (mantém a farm de contas de teste criando e renovando as chaves de 3h sozinha), `VOKE_BIND=0.0.0.0` (quando atrás de proxy TLS) e `VOKE_CORS_ORIGIN=*` para uso a partir de navegadores de outras origens. O Dockerfile da raiz compila a imagem; os arquivos `data/*` são efêmeros dentro do contêiner — em hosts sem disco persistente (por exemplo, camadas free que limpam o disco em cada deploy), as contas públicas e a farm precisam ser recriadas após cada deploy.

### Publicar no Oracle Cloud Always Free (recomendado)

VM sempre ligada, com disco persistente: as contas públicas e a farm sobrevivem a reinicializações e a qualquer atualização de código, e o serviço renova sozinho se cair. Custo: zero.

1. Crie uma conta [Always Free](https://www.oracle.com/cloud/free/) (cartão apenas para verificação; a instância precisa ser criada marcando "Always Free")
2. Crie a instância: Ubuntu 22.04 ou 24.04, shape **A1** (ARM) com até 4 núcleos, IP público, e abra as portas 22, 80 e 443 na security list
3. Na instância (usuário `ubuntu` no A1, `opc` no AMD), execute o instalador:
   ```bash
   curl -fsSL https://raw.githubusercontent.com/ViniACardozo/VokeProxy/main/deploy/oracle-setup.sh -o /tmp/voke-setup.sh
   sudo bash /tmp/voke-setup.sh
   ```
   Com domínio próprio: `VOKE_DOMAIN=api.seudominio.com sudo bash /tmp/voke-setup.sh` (HTTPS automático via Let's Encrypt). Sem domínio: Cloudflare no plano grátis encaminha `api.seudominio` para o IP da VM e o HTTPS fica por conta do Cloudflare
4. O instalador deixa Node 22, o serviço `vokeproxy` (systemd, reinicia sozinho), o Caddy e a farm de contas ligada. A senha do painel é impressa ao final e fica em `data/admin_secret.txt`

Para atualizar o código depois, o disco de dados nunca é tocado:

```bash
cd /opt/vokeproxy && sudo git pull && sudo systemctl restart vokeproxy
```

### Publicar no Render (free tier, alternativa)

O `render.yaml` na raiz configura o serviço completo. Passos:

1. Envie o repositório para o GitHub: `git push origin main`
2. Em [render.com](https://render.com), em **New → Blueprint**, conecte o repositório e crie o serviço (o blueprint usa o plano free, região de Frankfurt, Node 22)
3. Adicione um monitor no [UptimeRobot](https://uptime.com) (plano grátis) apontando para `https://SEU-SERVIÇO.onrender.com/health` com intervalo de 5 min — o ping mantém o free tier acordado e o keeper renovando a farm em tempo real
4. Acompanhe a farm e as contas em `https://SEU-SERVIÇO.onrender.com/admin` (senha gerada em `data/admin_secret.txt` no primeiro boot, visível nos logs)

Atenção: o disco do free tier é efêmero e é limpo a cada deploy. Como o blueprint define `VOKE_STATE_SECRET`, as chaves `vk_live_…` continuam válidas após a limpeza — o que some é só o cadastro (e-mail e senha; a pessoa se cadastra de novo, mas a chave antiga segue funcionando) e os contadores de uso. A farm se regenera sozinha em poucos minutos (keeper ativo). Limites por conta: `PUBLIC_RPM` (20/min), `PUBLIC_DAY_REQ` (400/dia) e `PUBLIC_DAY_TOKENS` (4M/dia) — ajustáveis pelas variáveis do serviço no Render.

## Testes

Os testes de gateway usam apenas credenciais e um serviço upstream simulados em diretórios temporários:

```powershell
node --test build/gateway.test.cjs
```

Os testes do modo público sobem um upstream mockado junto com o `server.cjs` e validam site, registro, chaves, limites e `/v1`:

```powershell
node tools/test-public.cjs
```

## Publicação

O código-fonte fica no GitHub. Os executáveis são distribuídos como anexos de Releases e não são armazenados no histórico Git.
