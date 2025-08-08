# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- **Start development server**: `npm run dev` (uses Turbopack for faster builds)
- **Build production**: `npm run build`
- **Start production server**: `npm start`
- **Lint code**: `npm run lint`

The development server runs on http://localhost:3000

## Architecture Overview

This is a **FRED Economic Indicators Dashboard** built as a Next.js 15 application that recreates a Figma design mockup. The architecture follows Next.js App Router conventions with TypeScript.

### Key Technologies
- **Next.js 15** with App Router and Turbopack
- **React 19** with client-side state management
- **Recharts** for interactive data visualization
- **Tailwind CSS v4** for styling
- **TypeScript** for type safety

### Application Structure

**Single-page dashboard application** (`app/page.tsx`) containing:
- **Sidebar Navigation**: Static menu with economic indicator categories (Key Indicators, Inflation, Employment, etc.)
- **Main Dashboard**: 2x2 grid layout displaying four economic charts
- **Chart Components**: All using Recharts LineChart with consistent styling

### Data Architecture

Currently uses **static sample data** defined as constants in `page.tsx`:
- `cpiData` - Consumer Price Index over 5 years
- `unemploymentData` - Monthly unemployment rates 
- `longTermRatesData` - 10-year government bond yields
- `shortTermRatesData` - 3-month interest rates

Each dataset follows the structure: `{ date: string, value: number }[]`

### Component Design

**Single-component architecture**: The entire dashboard is contained in one component (`Dashboard`) that:
- Uses `useState` for sidebar navigation state
- Renders four identical chart containers with different data sources
- Applies consistent Recharts configuration across all charts
- Uses Tailwind for responsive grid layout and card styling

### Chart Configuration

All charts share common Recharts settings:
- Clean axes without lines/ticks
- Subtle grid lines (`#f0f0f0`)
- Blue color scheme (`#3b82f6`)
- Responsive containers with 264px height
- Custom tooltip styling matching the design

### Future Data Integration

The current static data structure is designed to be easily replaced with API calls. Each data constant can be swapped with a fetch operation or real-time data source while maintaining the same `{ date, value }` interface.