import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import type { Stock, StockAnalysis } from './types';
import { nifty50Stocks, fetchStockAnalysis } from './data/mockData';
import Navbar from './components/Navbar';

function App() {
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null);
  const [analysis, setAnalysis] = useState<StockAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStockId, setLoadingStockId] = useState<string | null>(null);

  const handleStockSelect = async (stock: Stock) => {
    setSelectedStock(stock);
    setLoadingStockId(stock.id);
    setIsLoading(true);
    setAnalysis(null);

    try {
      const stockAnalysis = await fetchStockAnalysis(stock.symbol);
      setAnalysis(stockAnalysis);
    } catch (error) {
      console.error('Error fetching stock analysis:', error);
    } finally {
      setIsLoading(false);
      setLoadingStockId(null);
    }
  };

  return (
    <div className='h-screen grid grid-cols-[auto_1fr] grid-rows-[auto_1fr] bg-gray-50'>
      {/* Sidebar - spans full height on left */}
      <Sidebar
        stocks={nifty50Stocks}
        onStockSelect={handleStockSelect}
        selectedStockId={selectedStock?.id || null}
        loadingStockId={loadingStockId}
      />

      {/* Navbar - top right, spans remaining width */}
      <Navbar />

      {/* Dashboard - bottom right, takes remaining space */}
      <Dashboard analysis={analysis} isLoading={isLoading} />
    </div>
  );
}

export default App;
