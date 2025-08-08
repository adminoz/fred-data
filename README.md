# FRED-DATA

A real-time dashboard displaying key economic indicators from the Federal Reserve Economic Data (FRED) system, built with Next.js, React, TypeScript, and Recharts.

## Features

- **Real-time FRED Data Integration**: Fetches live economic data from the FRED API
- **Four Key Economic Indicators**:
  - Consumer Price Index (CPI)
  - Unemployment Rate
  - 10-Year Treasury Yields
  - 3-Month Treasury Rates
- **Interactive Charts**: Built with Recharts for responsive, interactive data visualization
- **Loading States**: Smooth loading experience with fallback data
- **Professional Design**: Matches the authentic FRED dashboard design

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Get FRED API Key (Optional but Recommended)

1. Visit [FRED API Key Registration](https://fred.stlouisfed.org/docs/api/api_key.html)
2. Create a free account
3. Generate your API key
4. Copy `.env.local.example` to `.env.local`
5. Add your API key:

```bash
cp .env.local.example .env.local
# Edit .env.local and replace 'your_fred_api_key_here' with your actual key
```

**Note**: The app works without an API key using realistic fallback data, but real-time data requires the API key.

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Architecture

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Charts**: Recharts
- **Data Source**: FRED API with fallback data

## FRED Series Used

- **CPIAUCSL**: Consumer Price Index for All Urban Consumers
- **UNRATE**: Unemployment Rate
- **GS10**: 10-Year Treasury Constant Maturity Rate
- **GS3M**: 3-Month Treasury Constant Maturity Rate

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx           # Main dashboard component
│   └── globals.css        # Global styles
├── lib/
│   └── fred-api.ts        # FRED API integration
├── .env.local.example     # Environment variables template
└── README.md
```

## Deployment

The app can be deployed on Vercel, Netlify, or any platform supporting Next.js:

```bash
npm run build
npm start
```

## API Rate Limits

The FRED API has generous rate limits for personal use. The app implements:
- Parallel data fetching for better performance
- Error handling with fallback to static data
- Reasonable request limits to prevent rate limiting

## License

This project is for educational and personal use.