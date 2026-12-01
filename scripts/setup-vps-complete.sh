#!/bin/bash
# ============================================================================
# SORELLE.TECH - VPS Complete Setup Script
# Run this on your Hostinger VPS as root:
#   ssh root@2.25.20.49   (password: Oluhostinger1@)
# ============================================================================
set -e

DOMAIN="sorelle.tech"
APP_DIR="/var/www/sorelle"
EMAIL="admin@sorelle.tech"

echo "============================================================"
echo "  VPS Setup for $DOMAIN"
echo "============================================================"

# 1. Update system
echo "[1/10] Updating system packages..."
apt-get update -y && apt-get upgrade -y

# 2. Install essential packages
echo "[2/10] Installing essential packages..."
apt-get install -y \
    curl wget git ufw nginx certbot python3-certbot-nginx \
    docker.io docker-compose unzip software-properties-common \
    ca-certificates gnupg lsb-release apt-transport-https

# 3. Install Node.js 20 (for Prisma CLI)
echo "[3/10] Installing Node.js 20..."
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt-get install -y nodejs

# 4. Enable Docker
echo "[4/10] Enabling Docker..."
systemctl start docker
systemctl enable docker

# 5. Configure Firewall (UFW)
echo "[5/10] Configuring firewall..."
ufw default deny incoming
ufw default allow outgoing
ufw allow 22/tcp   # SSH
ufw allow 80/tcp   # HTTP
ufw allow 443/tcp  # HTTPS
# PostgreSQL (5432) is intentionally NOT opened publicly — it stays on localhost only
ufw --force enable

# 6. Create directories
echo "[6/10] Creating directories..."
mkdir -p "$APP_DIR"
mkdir -p /var/www/html
mkdir -p /var/log/sorelle

# 7. Start and enable Nginx
echo "[7/10] Starting Nginx..."
systemctl start nginx
systemctl enable nginx

# 8. Verify installations
echo "[8/10] Verifying installations..."
echo "Docker:         $(docker --version)"
echo "Docker Compose: $(docker-compose --version 2>/dev/null || docker compose version)"
echo "Nginx:          $(nginx -v 2>&1)"
echo "Certbot:        $(certbot --version)"
echo "Node.js:        $(node --version)"
echo "NPM:            $(npm --version)"

# 9. Firewall status
echo "[9/10] Firewall status..."
ufw status

# 10. Done
echo "============================================================"
echo "  VPS Setup Complete!"
echo "============================================================"
echo ""
echo "IMMEDIATE NEXT STEPS:"
echo ""
echo "1. Cloudflare DNS (since you use Cloudflare nameservers):"
echo "   Log into Cloudflare -> DNS -> Records, add A records:"
echo "   - Name: @        -> IPv4: 2.25.20.49"
echo "   - Name: www      -> IPv4: 2.25.20.49"
echo "   - Name: images   -> IPv4: 2.25.20.49"
echo "   Proxy status: DNS only (grey cloud) for all three"
echo ""
echo "2. Clone your repo onto the VPS:"
echo "   git clone <your-repo-url> $APP_DIR"
echo ""
echo "3. Configure production environment:"
echo "   cp $APP_DIR/.env.production.example $APP_DIR/.env"
echo "   nano $APP_DIR/.env"
echo ""
echo "4. Configure Nginx (copy from your project):"
echo "   cp $APP_DIR/nginx/sorelle.tech.conf /etc/nginx/sites-available/sorelle.tech"
echo "   ln -s /etc/nginx/sites-available/sorelle.tech /etc/nginx/sites-enabled/"
echo "   rm -f /etc/nginx/sites-enabled/default"
echo "   nginx -t && systemctl restart nginx"
echo ""
echo "5. Install SSL with Certbot:"
echo "   certbot --nginx -d $DOMAIN -d www.$DOMAIN --email $EMAIL --agree-tos --non-interactive --redirect"
echo "   certbot --nginx -d images.$DOMAIN --email $EMAIL --agree-tos --non-interactive --redirect"
echo ""
echo "6. Deploy from your LOCAL machine:"
echo "   export VPS_ADDRESS=2.25.20.49"
echo "   export SSH_KEY=~/.ssh/id_rsa"
echo "   ./deploy.sh"
echo ""
echo "============================================================"