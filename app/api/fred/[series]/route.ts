import { NextRequest } from 'next/server';

const FRED_API_KEY = process.env.NEXT_PUBLIC_FRED_API_KEY;
const FRED_BASE_URL = 'https://api.stlouisfed.org/fred';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ series: string }> }
) {
  const { series } = await params;
  const { searchParams } = new URL(request.url);
  const limit = searchParams.get('limit') || '60';

  if (!FRED_API_KEY) {
    return Response.json(
      { error: 'FRED API key not configured' },
      { status: 500 }
    );
  }

  try {
    const url = new URL(`${FRED_BASE_URL}/series/observations`);
    url.searchParams.set('series_id', series);
    url.searchParams.set('api_key', FRED_API_KEY);
    url.searchParams.set('file_type', 'json');
    url.searchParams.set('limit', limit);
    url.searchParams.set('sort_order', 'desc');

    const response = await fetch(url.toString());
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error(`FRED API error for series ${series}: ${response.status} - ${errorText}`);
      
      // Return a specific error that the frontend can handle
      return Response.json(
        { error: `FRED series ${series} not found or invalid`, status: response.status },
        { status: 404 }
      );
    }

    const data = await response.json();
    
    return Response.json(data);
  } catch (error) {
    console.error(`Error fetching FRED data for ${series}:`, error);
    return Response.json(
      { error: 'Failed to fetch FRED data' },
      { status: 500 }
    );
  }
}