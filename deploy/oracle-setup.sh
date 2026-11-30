#!/usr/bin/env bash
# VokeProxy — instalador para Oracle Cloud Always Free (Ubuntu 22.04/24.04, ARM A1 ou AMD)
# Uso:
#   curl -fsSL https://raw.githubusercontent.com/ViniACardozo/VokeProxy/main/deploy/oracle-setup.sh -o /tmp/voke-setup.sh
#   sudo bash /tmp/voke-setup.sh                      # HTTP na porta 80 (bom para Cloudflare proxy)
#   VOKE_DOMAIN=api.seudominio.com sudo bash /tmp/voke-setup.sh   # HTTPS direto (Let's Encrypt)
set -euo pipefail

REPO="${VOKE_REPO:-https://github.com/ViniACardozo/VokeProxy.git}"
APP_DIR=/opt/vokeproxy
DATA_DIR=/opt/vokeproxy/data
DOMAIN="${VOKE_DOMAIN:-}"
MIN_ALIVE="${VOKE_MIN_ALIVE:-5}"

echo "==> Node 22"
if ! command -v node >/dev/null 2>&1 || [ "$(node -p 'parseInt(process.versions.node)')" -lt 20 ]; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y nodejs
fi
node --version

echo "==> Código em $APP_DIR"
if [ ! -d "$APP_DIR/.git" ]; then
  rm -rf "$APP_DIR"
  git clone "$REPO" "$APP_DIR"
fi
cd "$APP_DIR"
git pull || true

echo "==> Dados persistentes em $DATA_DIR"
mkdir -p "$DATA_DIR"

echo "==> Serviço systemd (rena sozinho se cair)"
cat > /etc/systemd/system/vokeproxy.service <<EOF
[Unit]
Description=VokeProxy
After=network-online.target
Wants=network-online.target

[Service]
WorkingDirectory=$APP_DIR
Environment=HOME=/root
Environment=VOKE_PORT=8899
Environment=VOKE_BIND=127.0.0.1
Environment=VOKE_DATA_DIR=$DATA_DIR
Environment=VOKE_FARM_KEEPER=1
Environment=VOKE_PUBLIC=1
Environment=VOKE_MIN_ALIVE=$MIN_ALIVE
Environment=VOKE_CORS_ORIGIN=*
Environment=PUBLIC_RPM=20
Environment=PUBLIC_DAY_REQ=400
Environment=PUBLIC_DAY_TOKENS=4000000
ExecStart=$(command -v node) server.cjs
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload
systemctl enable --now vokeproxy

echo "==> Aguardando o proxy subir"
for i in $(seq 1 30); do
  if curl -fsS "http://127.0.0.1:8899/health" >/dev/null 2>&1; then
    break
  fi
  sleep 2
done
curl -fsS "http://127.0.0.1:8899/health" && echo

echo "==> Caddy (proxy reverso na frente)"
apt-get install -y caddy
if [ -n "$DOMAIN" ]; then
  cat > /etc/caddy/Caddyfile <<EOF
$DOMAIN {
	reverse_proxy 127.0.0.1:8899
}
EOF
  echo "HTTPS automático (Let's Encrypt) para $DOMAIN"
else
  cat > /etc/caddy/Caddyfile <<EOF
:80 {
	reverse_proxy 127.0.0.1:8899
}
EOF
  echo "HTTP na porta 80 (aponte Cloudflare proxy ou use a URL direta)"
fi
systemctl enable --now caddy

echo
echo "============================================"
echo " Pronto. Farm de contas ligada (min_alive=$MIN_ALIVE)."
echo " Site:      http://${DOMAIN:-<ip-publico>}/"
echo " API:       http://${DOMAIN:-<ip-publico>}/v1"
echo " Admin:     http://${DOMAIN:-<ip-publico>}/admin"
echo " Senha:     $(cat $DATA_DIR/admin_secret.txt)"
echo
echo " Atualizar o código (data/ fica intacta):"
echo "   cd $APP_DIR && sudo git pull && sudo systemctl restart vokeproxy"
echo " Ver o serviço:"
echo "   journalctl -u vokeproxy -f"
echo "============================================"
