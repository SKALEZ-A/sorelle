#!/bin/bash

# ============================================================================
# VPS Server Setup Script for sorelle.tech on Hostinger
# Run this script on your fresh Ubuntu VPS as root
# ============================================================================

set -e

DOMAIN="sorelle.tech"
APP_DIR="/var/www/sorelle"
EMAIL="admin@sorelle.tech"  # Change this to your email for Let's Encrypt

echo "🔧 Setting up VPS for $DOMAIN..."

# 1. Update system
echo "📦 Updating system packages..."
apt-get update && apt-get upgrade -y

# 2. Install essential packages
echo "📦 Installing essential packages..."
apt-get install -y curl wget git ufw nginx certbot python3-certbot-nginx \
    docker.io docker-compose unzip software-properties-common

# 3. Start and enable Docker
echo "🐳 Starting Docker..."
systemctl start docker
systemctl enable docker

# 4. Configure firewall (UFW)
echo "🔥 Configuring firewall..."
ufw default deny incoming
ufw default allow outgoing
ufw allow 22/tcp      # SSH
ufw allow 80/tcp      # HTTP
ufw allow 443/tcp     # HTTPS
ufw allow 5432/tcp    # PostgreSQL (only if you need remote DB access; ideally restrict to localhost)
ufw --force enable

# 5. Create app directory
echo "📁 Creating app directory..."
mkdir -p $APP_DIR
mkdir -p /var/www/html
mkdir -p /var/log/sorelle

# 6. Install Node.js (for running prisma commands locally if needed)
echo "🟢 Installing Node.js..."
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt-get install -y nodejs

echo "✅ VPS base setup complete!"
echo ""
echo "Next steps:"
echo "1. Clone your repo: git clone <your-repo-url> $APP_DIR"
echo "2. Copy .env.production.example to .env and fill in your values"
echo "3. Set up DNS: Point sorelle.tech and www.sorelle.tech to this VPS IP"
echo "4. Run: ./deploy.sh from your local machine"
echo "5. Set up SSL: certbot --nginx -d $DOMAIN -d www.$DOMAIN --email $EMAIL"
echo "6. Set up images subdomain: certbot --nginx -d images.$DOMAIN --email $EMAIL"