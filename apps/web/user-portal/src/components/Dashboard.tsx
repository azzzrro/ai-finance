import type { StockAnalysis as StockAnalysisType } from '../types';
import StockAnalysis from './StockAnalysis';
import TrendingNews from './TrendingNews';
import Loader from './Loader';
import { trendingNews } from '../data/mockData';
import { BarChart3, TrendingUp } from 'lucide-react';

interface DashboardProps {
  analysis: StockAnalysisType | null;
  isLoading: boolean;
}

export default function Dashboard({ analysis, isLoading }: DashboardProps) {
  if (isLoading) {
    return <Loader />;
  }

  if (!analysis) {
    return (
      <div className='bg-gray-100 overflow-y-auto flex items-center justify-center'>
        <div className='text-center max-w-xl px-6'>
          <div className='w-24 h-24 bg-black rounded-full flex items-center justify-center mx-auto mb-6'>
            <BarChart3 className='w-12 h-12 text-white' />
          </div>
          <h2 className='text-2xl font-bold text-gray-900 mb-3'>
            Welcome to AI Stock Analysis
          </h2>
          <p className='text-gray-600 mb-6'>
            Select a stock from the sidebar and click "Get AI Suggestion" to
            receive comprehensive analysis powered by advanced AI algorithms.
          </p>
          <div className='flex items-center justify-center gap-8 text-sm text-gray-500'>
            <div className='flex items-center gap-2'>
              <TrendingUp className='w-5 h-5 text-green-500' />
              <span>Technical Analysis</span>
            </div>
            <div className='flex items-center gap-2'>
              <BarChart3 className='w-5 h-5 text-blue-500' />
              <span>Fundamentals</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className='bg-gray-100 overflow-y-auto'>
      <div className='max-w-7xl mx-auto p-7 space-y-6'>
        {/* Stock Analysis Section */}
        <StockAnalysis analysis={analysis} />

        {/* Trending News Section */}
        <TrendingNews news={trendingNews} stockSymbol={analysis.symbol} />
      </div>
    </div>
  );
}
