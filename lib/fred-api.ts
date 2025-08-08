// FRED API utilities
// Get your free API key from: https://fred.stlouisfed.org/docs/api/api_key.html

export interface FREDDataPoint {
  date: string;
  value: number;
}

export interface FREDResponse {
  observations: Array<{
    date: string;
    value: string;
  }>;
}

// FRED API requests are now handled through Next.js API routes to avoid CORS issues

// FRED Series IDs organized by category
export const FRED_SERIES = {
  // Key Indicators
  CPI: 'CPIAUCSL',           // Consumer Price Index for All Urban Consumers
  UNEMPLOYMENT: 'UNRATE',    // Unemployment Rate
  TREASURY_10Y: 'GS10',      // 10-Year Treasury Constant Maturity Rate
  TREASURY_3M: 'GS3M',       // 3-Month Treasury Constant Maturity Rate
  
  // Inflation
  CORE_CPI: 'CPILFESL',      // Core CPI (less food and energy)
  PCE: 'PCEPI',              // Personal Consumption Expenditures Price Index
  PRODUCER_PRICE: 'PPIFIS',  // Producer Price Index
  INFLATION_EXPECTATIONS: 'T5YIE', // 5-Year Breakeven Inflation Rate
  
  // Employment  
  EMPLOYMENT_POPULATION: 'EMRATIO', // Employment-Population Ratio
  LABOR_PARTICIPATION: 'CIVPART',   // Labor Force Participation Rate
  NONFARM_PAYROLLS: 'PAYEMS',      // All Employees: Total Nonfarm Payrolls
  INITIAL_CLAIMS: 'ICSA',          // Initial Claims (weekly)
  
  // Interest Rates
  FEDERAL_FUNDS: 'FEDFUNDS',       // Federal Funds Rate
  TREASURY_2Y: 'GS2',              // 2-Year Treasury
  TREASURY_5Y: 'GS5',              // 5-Year Treasury
  MORTGAGE_30Y: 'MORTGAGE30US',    // 30-Year Fixed Rate Mortgage
  
  // Economic Growth
  GDP: 'GDP',                      // Gross Domestic Product
  GDP_PER_CAPITA: 'A939RX0Q048SBEA', // Real GDP Per Capita
  INDUSTRIAL_PRODUCTION: 'INDPRO', // Industrial Production Index
  RETAIL_SALES: 'RSXFS',          // Advance Retail Sales
  
  // Exchange Rates
  TRADE_WEIGHTED_DOLLAR: 'DTWEXBGS', // Trade Weighted U.S. Dollar Index
  EUR_USD: 'DEXUSEU',               // Euro to Dollar Exchange Rate
  YEN_USD: 'DEXJPUS',               // Japanese Yen to Dollar
  POUND_USD: 'DEXUSUK',             // British Pound to Dollar
  
  // Housing
  HOUSING_STARTS: 'HOUST',          // Housing Starts
  EXISTING_HOME_SALES: 'EXHOSLUSM495S', // Existing Home Sales
  MEDIAN_HOME_PRICE: 'MSPUS',       // Median Sales Price of Houses
  MORTGAGE_DELINQUENCY: 'DRSFRMACBS', // Delinquency Rate on Single-Family
  
  // Consumer Spending
  PERSONAL_SPENDING: 'PCE',         // Personal Consumption Expenditures
  CONSUMER_SENTIMENT: 'UMCSENT',    // University of Michigan Consumer Sentiment
  CREDIT_CARD_DEBT: 'TOTALSL',      // Total Consumer Credit
  PERSONAL_SAVING_RATE: 'PSAVERT'   // Personal Saving Rate
};

/**
 * Fetch data from FRED API for a specific series via our Next.js API route
 */
async function fetchFREDSeries(seriesId: string, limit = 60): Promise<FREDDataPoint[]> {
  try {
    const url = new URL(`/api/fred/${seriesId}`, window.location.origin);
    url.searchParams.set('limit', limit.toString());

    const response = await fetch(url.toString());
    
    if (!response.ok) {
      if (response.status === 500) {
        console.warn('FRED API error, using fallback data');
        return getFallbackData(seriesId);
      }
      throw new Error(`API error: ${response.status}`);
    }

    const data: FREDResponse = await response.json();
    
    return data.observations
      .filter(obs => obs.value !== '.')  // Filter out missing values
      .map(obs => ({
        date: obs.date,
        value: parseFloat(obs.value)
      }))
      .reverse(); // Reverse to get chronological order
      
  } catch (error) {
    console.error(`Error fetching FRED data for ${seriesId}:`, error);
    return getFallbackData(seriesId);
  }
}

/**
 * Get fallback data when API is unavailable
 */
function getFallbackData(seriesId: string): FREDDataPoint[] {
  const fallbackData: Record<string, FREDDataPoint[]> = {
    [FRED_SERIES.CPI]: [
      { date: '2020-01', value: 257.971 },
      { date: '2020-07', value: 259.101 },
      { date: '2021-01', value: 261.582 },
      { date: '2021-07', value: 273.003 },
      { date: '2022-01', value: 281.148 },
      { date: '2022-07', value: 296.364 },
      { date: '2023-01', value: 299.170 },
      { date: '2023-07', value: 307.789 },
      { date: '2024-01', value: 308.417 },
      { date: '2024-07', value: 313.534 },
    ],
    [FRED_SERIES.UNEMPLOYMENT]: [
      { date: '2024-01', value: 3.7 },
      { date: '2024-02', value: 3.9 },
      { date: '2024-03', value: 3.8 },
      { date: '2024-04', value: 3.9 },
      { date: '2024-05', value: 4.0 },
      { date: '2024-06', value: 4.0 },
      { date: '2024-07', value: 4.3 },
      { date: '2024-08', value: 4.2 },
      { date: '2024-09', value: 4.1 },
      { date: '2024-10', value: 4.1 },
      { date: '2024-11', value: 4.2 },
      { date: '2024-12', value: 4.1 },
    ],
    [FRED_SERIES.TREASURY_10Y]: [
      { date: '2020-01', value: 1.51 },
      { date: '2020-07', value: 0.52 },
      { date: '2021-01', value: 1.07 },
      { date: '2021-07', value: 1.22 },
      { date: '2022-01', value: 1.78 },
      { date: '2022-07', value: 2.95 },
      { date: '2023-01', value: 3.38 },
      { date: '2023-07', value: 3.96 },
      { date: '2024-01', value: 4.02 },
      { date: '2024-07', value: 4.28 },
    ],
    [FRED_SERIES.TREASURY_3M]: [
      { date: '2020-01', value: 1.54 },
      { date: '2020-07', value: 0.11 },
      { date: '2021-01', value: 0.09 },
      { date: '2021-07', value: 0.05 },
      { date: '2022-01', value: 0.21 },
      { date: '2022-07', value: 2.11 },
      { date: '2023-01', value: 4.55 },
      { date: '2023-07', value: 5.26 },
      { date: '2024-01', value: 5.02 },
      { date: '2024-07', value: 5.35 },
    ],
  };

  return fallbackData[seriesId] || [];
}

/**
 * Format date for display in charts
 */
function formatChartDate(date: string, frequency: 'monthly' | 'quarterly' | 'yearly'): string {
  const dateObj = new Date(date);
  
  switch (frequency) {
    case 'yearly':
      return dateObj.getFullYear().toString();
    case 'quarterly':
      const quarter = Math.floor(dateObj.getMonth() / 3) + 1;
      return `Q${quarter} ${dateObj.getFullYear()}`;
    case 'monthly':
    default:
      return dateObj.toLocaleDateString('en-US', { 
        month: 'short', 
        year: '2-digit' 
      });
  }
}

/**
 * Category-specific data configurations
 */
export const CHART_CONFIGS = {
  'Key Indicators': [
    { title: 'Consumer Price Index (CPI)', seriesId: FRED_SERIES.CPI, limit: 60, frequency: 'yearly' as const },
    { title: 'Unemployment Rate', seriesId: FRED_SERIES.UNEMPLOYMENT, limit: 12, frequency: 'monthly' as const },
    { title: '10-Year Treasury Yields', seriesId: FRED_SERIES.TREASURY_10Y, limit: 120, frequency: 'yearly' as const },
    { title: '3-Month Treasury Rates', seriesId: FRED_SERIES.TREASURY_3M, limit: 40, frequency: 'quarterly' as const }
  ],
  'Inflation': [
    { title: 'Consumer Price Index', seriesId: FRED_SERIES.CPI, limit: 60, frequency: 'yearly' as const },
    { title: 'Core CPI (ex Food & Energy)', seriesId: FRED_SERIES.CORE_CPI, limit: 60, frequency: 'yearly' as const },
    { title: 'Personal Consumption Expenditures', seriesId: FRED_SERIES.PCE, limit: 60, frequency: 'yearly' as const },
    { title: 'Producer Price Index', seriesId: FRED_SERIES.PRODUCER_PRICE, limit: 60, frequency: 'yearly' as const }
  ],
  'Employment': [
    { title: 'Unemployment Rate', seriesId: FRED_SERIES.UNEMPLOYMENT, limit: 24, frequency: 'monthly' as const },
    { title: 'Employment-Population Ratio', seriesId: FRED_SERIES.EMPLOYMENT_POPULATION, limit: 24, frequency: 'monthly' as const },
    { title: 'Labor Force Participation Rate', seriesId: FRED_SERIES.LABOR_PARTICIPATION, limit: 24, frequency: 'monthly' as const },
    { title: 'Nonfarm Payrolls', seriesId: FRED_SERIES.NONFARM_PAYROLLS, limit: 24, frequency: 'monthly' as const }
  ],
  'Interest Rates': [
    { title: 'Federal Funds Rate', seriesId: FRED_SERIES.FEDERAL_FUNDS, limit: 60, frequency: 'monthly' as const },
    { title: '2-Year Treasury', seriesId: FRED_SERIES.TREASURY_2Y, limit: 120, frequency: 'yearly' as const },
    { title: '10-Year Treasury', seriesId: FRED_SERIES.TREASURY_10Y, limit: 120, frequency: 'yearly' as const },
    { title: '30-Year Mortgage Rate', seriesId: FRED_SERIES.MORTGAGE_30Y, limit: 60, frequency: 'yearly' as const }
  ],
  'Economic Growth': [
    { title: 'Gross Domestic Product', seriesId: FRED_SERIES.GDP, limit: 40, frequency: 'quarterly' as const },
    { title: 'Real GDP Per Capita', seriesId: FRED_SERIES.GDP_PER_CAPITA, limit: 40, frequency: 'yearly' as const },
    { title: 'Industrial Production Index', seriesId: FRED_SERIES.INDUSTRIAL_PRODUCTION, limit: 60, frequency: 'monthly' as const },
    { title: 'Retail Sales', seriesId: FRED_SERIES.RETAIL_SALES, limit: 24, frequency: 'monthly' as const }
  ],
  'Exchange Rates': [
    { title: 'Trade Weighted Dollar Index', seriesId: FRED_SERIES.TRADE_WEIGHTED_DOLLAR, limit: 60, frequency: 'monthly' as const },
    { title: 'Euro to USD', seriesId: FRED_SERIES.EUR_USD, limit: 120, frequency: 'monthly' as const },
    { title: 'Japanese Yen to USD', seriesId: FRED_SERIES.YEN_USD, limit: 120, frequency: 'monthly' as const },
    { title: 'British Pound to USD', seriesId: FRED_SERIES.POUND_USD, limit: 120, frequency: 'monthly' as const }
  ],
  'Housing': [
    { title: 'Housing Starts', seriesId: FRED_SERIES.HOUSING_STARTS, limit: 60, frequency: 'monthly' as const },
    { title: 'Existing Home Sales', seriesId: FRED_SERIES.EXISTING_HOME_SALES, limit: 60, frequency: 'monthly' as const },
    { title: 'Median Home Sales Price', seriesId: FRED_SERIES.MEDIAN_HOME_PRICE, limit: 40, frequency: 'quarterly' as const },
    { title: 'Mortgage Delinquency Rate', seriesId: FRED_SERIES.MORTGAGE_DELINQUENCY, limit: 40, frequency: 'quarterly' as const }
  ],
  'Consumer Spending': [
    { title: 'Personal Consumption Expenditures', seriesId: FRED_SERIES.PERSONAL_SPENDING, limit: 60, frequency: 'monthly' as const },
    { title: 'Consumer Sentiment Index', seriesId: FRED_SERIES.CONSUMER_SENTIMENT, limit: 60, frequency: 'monthly' as const },
    { title: 'Total Consumer Credit', seriesId: FRED_SERIES.CREDIT_CARD_DEBT, limit: 60, frequency: 'monthly' as const },
    { title: 'Personal Saving Rate', seriesId: FRED_SERIES.PERSONAL_SAVING_RATE, limit: 60, frequency: 'monthly' as const }
  ]
};

/**
 * Fetch data for a specific chart configuration
 */
export async function getChartData(seriesId: string, limit: number, frequency: 'monthly' | 'quarterly' | 'yearly'): Promise<FREDDataPoint[]> {
  const data = await fetchFREDSeries(seriesId, limit);
  return data.map(point => ({
    ...point,
    date: formatChartDate(point.date, frequency)
  }));
}

/**
 * Get all charts data for a specific category
 */
export async function getCategoryData(category: keyof typeof CHART_CONFIGS): Promise<{
  charts: Array<{
    title: string;
    data: FREDDataPoint[];
    seriesId: string;
  }>;
}> {
  const configs = CHART_CONFIGS[category];
  
  const results = await Promise.allSettled(
    configs.map(async config => ({
      title: config.title,
      seriesId: config.seriesId,
      data: await getChartData(config.seriesId, config.limit, config.frequency)
    }))
  );

  return {
    charts: results.map((result, index) => ({
      title: configs[index].title,
      seriesId: configs[index].seriesId,
      data: result.status === 'fulfilled' ? result.value.data : []
    }))
  };
}