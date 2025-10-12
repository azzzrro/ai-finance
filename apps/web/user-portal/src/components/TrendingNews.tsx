import type { NewsItem } from '../types';
import { Newspaper, TrendingUp, Clock } from 'lucide-react';

interface TrendingNewsProps {
  news: NewsItem[];
  stockSymbol?: string;
}

export default function TrendingNews({ news, stockSymbol }: TrendingNewsProps) {
  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-green-100 text-green-700';
      case 'negative':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getSentimentDot = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-green-500';
      case 'negative':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className='bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden'>
      {/* Header */}
      <div className='bg-gradient-to-br from-gray-700 to-black px-6 py-4'>
        <div className='flex items-center gap-3'>
          <TrendingUp className='w-6 h-6 text-white' />
          <div>
            <h2 className='text-xl font-bold text-white'>Trending News</h2>
            {stockSymbol && (
              <p className='text-purple-100 text-sm'>
                {stockSymbol} Latest Updates
              </p>
            )}
          </div>
        </div>
      </div>

      {/* News List */}
      <div className='divide-y divide-gray-200'>
        {news.map(item => (
          <div
            key={item.id}
            className='p-5 hover:bg-gray-50 transition-colors cursor-pointer'
          >
            <div className='flex items-start gap-3'>
              <div className='mt-1'>
                <Newspaper className='w-5 h-5 text-gray-400' />
              </div>
              <div className='flex-1 min-w-0'>
                <h4 className='font-medium text-gray-900 mb-2 leading-snug'>
                  {item.title}
                </h4>
                <div className='flex items-center gap-3 text-sm text-gray-500'>
                  <div className='flex items-center gap-1.5'>
                    <div
                      className={`w-2 h-2 rounded-full ${getSentimentDot(item.sentiment)}`}
                    ></div>
                    <span className='font-medium'>{item.source}</span>
                  </div>
                  <div className='flex items-center gap-1'>
                    <Clock className='w-3.5 h-3.5' />
                    <span>{item.time}</span>
                  </div>
                </div>
              </div>
              <div
                className={`px-2 py-1 rounded text-xs font-medium ${getSentimentColor(item.sentiment)}`}
              >
                {item.sentiment}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
