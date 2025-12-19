#!/bin/bash

# PMF Engine Setup Script

echo "🚀 Setting up PMF Engine..."

# Check if .env exists
if [ ! -f .env ]; then
  echo "📝 Creating .env file from .env.example..."
  cp .env.example .env
  echo "⚠️  Please edit .env and add your OPENAI_API_KEY and NEXTAUTH_SECRET"
else
  echo "✅ .env file already exists"
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Generate Prisma client
echo "🗄️  Generating Prisma client..."
npx prisma generate

# Push database schema
echo "🗄️  Setting up database..."
npx prisma db push

# Generate NextAuth secret if not set
if ! grep -q "NEXTAUTH_SECRET=your-secret-key-here-change-in-production" .env 2>/dev/null; then
  echo "✅ NEXTAUTH_SECRET is set"
else
  echo "⚠️  Please set NEXTAUTH_SECRET in .env (you can generate one with: openssl rand -base64 32)"
fi

echo ""
echo "✨ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Edit .env and add your OPENAI_API_KEY"
echo "2. Set NEXTAUTH_SECRET (generate with: openssl rand -base64 32)"
echo "3. Run 'npm run dev' to start the development server"
echo ""

