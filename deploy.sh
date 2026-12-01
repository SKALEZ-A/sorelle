#!/bin/bash

# VPS Deployment Script for Sorelle E-commerce
# Deploys to Hostinger VPS with domain sorelle.tech

set -e

# Required environment variables
if [ -z "$VPS_ADDRESS" ]; then
    echo "❌ VPS_ADDRESS environment variable is required (e.g., 2.25.20.49)"
    exit 1
fi

if [ -z "$SSH_KEY" ]; then
    echo "❌ SSH_KEY environment variable is required (path to your SSH private key)"
    exit 1
fi

VPS_USER="root"
APP_DIR="/var/www/sorelle"

echo "🚀 Starting deployment of sorelle.tech to $VPS_ADDRESS..."

# Step 1: Build Docker image locally
echo "📦 Building Docker image locally..."
docker build -t sorelle-app:latest .

# Step 2: Push image to VPS
echo "📤 Pushing image to VPS..."
docker save sorelle-app:latest | ssh -i "$SSH_KEY" "$VPS_USER@$VPS_ADDRESS" docker load

# Step 3: Deploy on VPS
echo "🔧 Deploying on VPS..."
ssh -i "$SSH_KEY" "$VPS_USER@$VPS_ADDRESS" << ENDSSH
    set -e

    # Create app directory if it doesn't exist
    if [ ! -d "$APP_DIR" ]; then
        mkdir -p $APP_DIR
    fi

    cd $APP_DIR

    # Pull latest code
    git pull origin main

    # Copy production environment file if it doesn't exist
    if [ ! -f .env ]; then
        cp .env.production.example .env
        echo "⚠️  Please configure .env file on the server with your real values!"
        echo "⚠️  Edit .env and set DATABASE_URL, NEXTAUTH_SECRET, R2 keys, Paystack keys, etc."
        exit 1
    fi

    # Stop existing containers
    docker-compose down --remove-orphans 2>/dev/null || true

    # Build and start new containers
    docker-compose up -d --build

    # Run database migrations
    docker-compose exec -T app npx prisma migrate deploy

    # Seed database if needed (uncomment for fresh installs)
    # docker-compose exec -T app npx prisma db seed

    echo "✅ Deployment complete!"
ENDSSH

echo "🎉 Deployment successful! Your site should be live at https://sorelle.tech"
