import type { Stock } from '../types';
import { TrendingUp, TrendingDown, Activity, Sparkles } from 'lucide-react';

interface StockCardProps {
  stock: Stock;
  onGetSuggestion: (stock: Stock) => void;
  isActive: boolean;
  isLoading: boolean;
}

export default function StockCard({
  stock,
  onGetSuggestion,
  isActive,
  isLoading,
}: StockCardProps) {
  const isPositive = stock.changePercent >= 0;

  return (
    <div
      className={`p-4 border-b border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer ${
        isActive ? 'bg-gray-100 border-l-4 border-l-gray-900' : ''
      }`}
    >
      <div className='flex items-start justify-between mb-3'>
        <div className='flex-1'>
          <h4 className='font-semibold text-gray-900 text-sm mb-1'>
            {stock.symbol}
          </h4>
          <p className='text-xs text-gray-500 truncate'>{stock.name}</p>
        </div>
        {isPositive ? (
          <TrendingUp className='w-4 h-4 text-green-500 flex-shrink-0 ml-2' />
        ) : (
          <TrendingDown className='w-4 h-4 text-red-500 flex-shrink-0 ml-2' />
        )}
      </div>

      <div className='mb-3'>
        <div className='text-lg font-bold text-gray-900'>
          ₹{stock.ltp.toLocaleString('en-IN')}
        </div>
        <div
          className={`text-xs font-medium ${isPositive ? 'text-green-600' : 'text-red-600'}`}
        >
          {isPositive ? '+' : ''}
          {stock.change.toFixed(2)} ({isPositive ? '+' : ''}
          {stock.changePercent.toFixed(2)}%)
        </div>
      </div>

      <div className='grid grid-cols-2 gap-2 mb-3 text-xs'>
        <div>
          <div className='text-gray-500 flex items-center gap-1'>
            <Activity className='w-3 h-3' />
            Volume
          </div>
          <div className='font-medium text-gray-900'>{stock.volume}</div>
        </div>
        <div>
          <div className='text-gray-500'>Market Cap</div>
          <div className='font-medium text-gray-900'>{stock.marketCap}</div>
        </div>
      </div>

      <button
        onClick={() => onGetSuggestion(stock)}
        disabled={isLoading}
        className={`w-full cursor-pointer py-2 px-3 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${
          isLoading
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-gradient-to-br from-green-500 to-green-700 text-white hover:from-green-600 hover:to-green-700'
        }`}
      >
        {isLoading ? (
          <>
            <div className='w-4 h-4 border-2 border-gray-500 border-t-transparent rounded-full animate-spin' />
            Analyzing...
          </>
        ) : (
          <>
            <Sparkles className='w-4 h-4' />
            {isActive ? 'Get Latest Analysis' : 'Get AI Suggestion'}
          </>
        )}
      </button>
    </div>
  );
}
