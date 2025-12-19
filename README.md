# PMF Engine - Product Market Fit Finder

An authenticated Next.js application for finding product market fit through market research, product planning, and analytics analysis.

## Features

- **Market Research**: Analyze markets and identify business opportunities and gaps using AI
- **Product Plan**: Create lightweight product plans based on market opportunities
- **Analyze**: Use product user analytics to inform your next product plan
- **Demo Mode**: Explore the application with prefilled demo data
- **Authentication**: Secure user authentication with NextAuth.js

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: SQLite with Prisma ORM
- **Authentication**: NextAuth.js
- **AI**: OpenAI GPT-4
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- OpenAI API key

### Installation

1. Clone the repository and install dependencies:

```bash
npm install
```

2. Set up environment variables:

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

Edit `.env` and add:
- `OPENAI_API_KEY`: Your OpenAI API key
- `NEXTAUTH_SECRET`: A random secret (generate with `openssl rand -base64 32`)
- `DATABASE_URL`: SQLite database URL (default: `file:./dev.db`)

3. Set up the database:

```bash
npx prisma generate
npx prisma db push
```

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Creating an Account

1. Navigate to `/register` to create a new account
2. Fill in your email, password (min 6 characters), and optional name
3. You'll be automatically logged in after registration

### Market Research

1. Go to the **Market Research** page
2. Toggle **Demo Mode** to use prefilled data, or enter a market to research
3. Click "Analyze Market" to get AI-generated opportunities
4. Review the identified opportunities with market size, competition, and feasibility ratings

### Product Plan

1. Go to the **Product Plan** page
2. Toggle **Demo Mode** to use prefilled data, or paste a market opportunity in JSON format
3. Click "Create Product Plan" to generate a product plan
4. Review the plan including features, target users, MVP features, and timeline

### Analyze

1. Go to the **Analyze** page
2. Toggle **Demo Mode** to use prefilled data, or paste your product metrics in JSON format
3. Click "Analyze Metrics" to get AI-generated insights
4. Review the summary, key findings, recommendations, and next steps

## Demo Mode

Demo mode allows you to explore the application without manually entering data. Simply toggle the "Demo Mode" switch on any page to use prefilled demo data. This is perfect for:
- Testing the application
- Demonstrating features
- Understanding the workflow

## Project Structure

```
pmf-engine/
├── app/
│   ├── api/              # API routes
│   │   ├── auth/         # Authentication endpoints
│   │   ├── market-research/
│   │   ├── product-plan/
│   │   └── analyze/
│   ├── components/       # React components
│   ├── dashboard/        # Dashboard page
│   ├── market-research/  # Market research page
│   ├── product-plan/     # Product plan page
│   ├── analyze/          # Analytics page
│   ├── login/            # Login page
│   └── register/         # Registration page
├── lib/                  # Utility libraries
├── prisma/               # Database schema
└── types/                # TypeScript type definitions
```

## Environment Variables

- `DATABASE_URL`: Database connection string
- `NEXTAUTH_SECRET`: Secret for NextAuth.js session encryption
- `NEXTAUTH_URL`: Base URL of your application
- `OPENAI_API_KEY`: Your OpenAI API key

## Database Schema

The application uses Prisma with SQLite and includes models for:
- **User**: User accounts
- **MarketResearch**: Market research results
- **ProductPlan**: Product plans
- **Analytics**: Analytics data and insights

## Development

- Run `npm run dev` to start the development server
- Run `npm run build` to build for production
- Run `npm run start` to start the production server
- Run `npm run lint` to check for linting errors

## License

MIT

