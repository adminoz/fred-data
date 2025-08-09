'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { 
  getCategoryData,
  CHART_CONFIGS,
  type FREDDataPoint 
} from '../lib/fred-api';

const menuItems = [
  { label: 'Key Indicators', icon: '📊' },
  { label: 'Inflation', icon: '📈' },
  { label: 'Employment', icon: '👥' },
  { label: 'Interest Rates', icon: '💰' },
  { label: 'Economic Growth', icon: '📊' },
  { label: 'Exchange Rates', icon: '💱' },
  { label: 'Housing', icon: '🏠' },
  { label: 'Consumer Spending', icon: '🛒' },
];

interface ChartInfo {
  title: string;
  data: FREDDataPoint[];
  seriesId: string;
}

export default function Dashboard() {
  const [activeItem, setActiveItem] = useState<keyof typeof CHART_CONFIGS>('Key Indicators');
  const [charts, setCharts] = useState<ChartInfo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCategoryData = async () => {
      setLoading(true);
      try {
        const categoryData = await getCategoryData(activeItem);
        setCharts(categoryData.charts);
      } catch (error) {
        console.error('Error loading category data:', error);
        setCharts([]);
      } finally {
        setLoading(false);
      }
    };

    loadCategoryData();
  }, [activeItem]);

  const ChartContainer = ({ 
    title, 
    data, 
    loading, 
    color = "#3b82f6",
    seriesId
  }: { 
    title: string; 
    data: FREDDataPoint[]; 
    loading: boolean;
    color?: string;
    seriesId?: string;
  }) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{title}</h3>
          <div className="flex items-center gap-2">
            <p className="text-sm text-gray-600">FRED</p>
            {seriesId && (
              <a 
                href={`https://fred.stlouisfed.org/series/${seriesId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-blue-600 hover:text-blue-800 hover:underline flex items-center gap-1"
                title={`View ${seriesId} on FRED website`}
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                Source
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="h-64">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            <span className="ml-2 text-gray-500">Loading data...</span>
          </div>
        ) : data.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <span className="text-gray-500">No data available</span>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="date" 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: '#666' }}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: '#666' }}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '6px',
                  fontSize: '12px'
                }}
                formatter={(value: number) => [
                  typeof value === 'number' ? value.toFixed(2) : value,
                  'Value'
                ]}
              />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke={color} 
                strokeWidth={2}
                dot={{ fill: color, strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-sm border-r border-gray-200 relative">
        <div className="p-6">
          <h1 className="text-xl font-bold text-gray-900">FRED Indicators</h1>
          <p className="text-sm text-gray-600 mt-1">Economic Data Dashboard</p>
        </div>
        
        <nav className="mt-6">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setActiveItem(item.label as keyof typeof CHART_CONFIGS)}
              className={`w-full flex items-center px-6 py-3 text-left transition-colors ${
                activeItem === item.label
                  ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <span className="mr-3">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
              <span className="ml-auto">›</span>
            </button>
          ))}
        </nav>
        
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-xs text-gray-500 text-center">
            Data provided by Federal Reserve Economic Data (FRED)
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {activeItem} Dashboard
            </h1>
            <p className="text-gray-600">
              Real-time economic data from the Federal Reserve Economic Data (FRED) system
            </p>
            {loading && (
              <div className="mt-2 text-sm text-blue-600">
                📡 Fetching latest {activeItem.toLowerCase()} data from FRED API...
              </div>
            )}
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {charts.map((chart, index) => (
              <ChartContainer
                key={`${activeItem}-${index}`}
                title={chart.title}
                data={chart.data}
                loading={loading}
                color={getChartColor(index)}
                seriesId={chart.seriesId}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper function to get different colors for charts
function getChartColor(index: number): string {
  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];
  return colors[index] || '#3b82f6';
}