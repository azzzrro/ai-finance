import type { Stock } from '../types';
import UserProfile from './UserProfile';
import StockCard from './StockCard';
import { userProfile } from '../data/mockData';
import { Search } from 'lucide-react';
import { useState } from 'react';
import { Input } from './ui/input';

interface SidebarProps {
  stocks: Stock[];
  onStockSelect: (stock: Stock) => void;
  selectedStockId: string | null;
  loadingStockId: string | null;
}

export default function Sidebar({
  stocks,
  onStockSelect,
  selectedStockId,
  loadingStockId,
}: SidebarProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStocks = stocks.filter(
    stock =>
      stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stock.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className='w-96 bg-white border-r border-gray-200 flex flex-col row-span-2 overflow-hidden'>
      <UserProfile user={userProfile} />

      {/* Search */}
      <div className='px-4 py-3 border-b border-gray-200'>
        <div className='relative'>
          <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400' />
          <Input
            type='text'
            placeholder='Search stocks...'
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className='pl-9'
          />
        </div>
      </div>

      {/* Stock List Header */}
      <div className='px-4 py-3 bg-gray-50 border-b border-gray-200'>
        <h3 className='font-semibold text-gray-900 text-sm'>Nifty 50 Stocks</h3>
        <p className='text-xs text-gray-500 mt-0.5'>
          {filteredStocks.length} stocks available
        </p>
      </div>

      {/* Scrollable Stock List */}
      <div className='flex-1 overflow-y-auto'>
        {filteredStocks.length > 0 ? (
          filteredStocks.map(stock => (
            <StockCard
              key={stock.id}
              stock={stock}
              onGetSuggestion={onStockSelect}
              isActive={selectedStockId === stock.id}
              isLoading={loadingStockId === stock.id}
            />
          ))
        ) : (
          <div className='flex flex-col items-center justify-center py-12 px-4'>
            <Search className='w-12 h-12 text-gray-300 mb-3' />
            <p className='text-gray-500 text-sm text-center'>
              No stocks found matching "{searchQuery}"
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
