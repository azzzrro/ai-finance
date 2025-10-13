import { TrendingUp, BarChart3, Activity } from 'lucide-react';

export default function Loader() {
  return (
    <div className='flex flex-col items-center justify-center h-full py-20'>
      <div className='relative w-24 h-24 mb-6'>
        <div className='absolute inset-0 border-4 border-blue-200 rounded-full'></div>
        <div className='absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin'></div>
        <div className='absolute inset-0 flex items-center justify-center'>
          <TrendingUp className='w-10 h-10 text-blue-600' />
        </div>
      </div>

      <h3 className='text-xl font-semibold text-gray-900 mb-2'>
        Analyzing Stock...
      </h3>
      <p className='text-sm text-gray-500 mb-6 text-center max-w-xs'>
        Our AI is processing market data, technical indicators, and fundamentals
      </p>

      <div className='flex items-center gap-6'>
        <div className='flex items-center gap-2 text-gray-600'>
          <div className='w-2 h-2 bg-blue-500 rounded-full animate-pulse'></div>
          <BarChart3 className='w-5 h-5' />
          <span className='text-sm'>Technical Analysis</span>
        </div>
        <div className='flex items-center gap-2 text-gray-600'>
          <div
            className='w-2 h-2 bg-purple-500 rounded-full animate-pulse'
            style={{ animationDelay: '0.2s' }}
          ></div>
          <Activity className='w-5 h-5' />
          <span className='text-sm'>Fundamentals</span>
        </div>
      </div>
    </div>
  );
}
