import type { UserProfile as UserProfileType } from '../types';
import { BarChart3, TrendingUp } from 'lucide-react';

interface UserProfileProps {
  user: UserProfileType;
}

export default function UserProfile({ user }: UserProfileProps) {
  return (
    <div className='p-6 border-b border-gray-200'>
      <div className='flex items-center gap-4 mb-4'>
        <div className='w-10 h-10 rounded-full bg-black flex items-center justify-center text-white'>
          <BarChart3 className='w-6 h-6' />
        </div>
        <div>
          <h3 className='font-semibold text-gray-900'>AI Finance</h3>
        </div>
      </div>

      <div className='bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-4'>
        <div className='flex items-center justify-between mb-2'>
          <span className='text-sm text-gray-600'>Portfolio Value</span>
          <TrendingUp
            className={`w-4 h-4 ${user.totalReturnPercent > 0 ? 'text-green-500' : 'text-red-500'}`}
          />
        </div>
        <div className='text-2xl font-bold text-gray-900 mb-1'>
          $
          {user.portfolioValue.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </div>
        <div
          className={`text-sm font-medium ${user.totalReturnPercent > 0 ? 'text-green-600' : 'text-red-600'}`}
        >
          {user.totalReturnPercent > 0 ? '+' : ''}
          {user.totalReturnPercent.toFixed(2)}%
          <span className='text-gray-500 ml-2'>
            (${user.totalReturn > 0 ? '+' : ''}
            {user.totalReturn.toFixed(2)})
          </span>
        </div>
      </div>
    </div>
  );
}
