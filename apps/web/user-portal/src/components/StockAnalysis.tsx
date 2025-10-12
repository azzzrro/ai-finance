import type { StockAnalysis as StockAnalysisType } from '../types';
import {
  TrendingUp,
  Target,
  AlertTriangle,
  Clock,
  Activity,
  BarChart3,
  Shield,
  CheckCircle2,
  XCircle,
  ShoppingCart,
  LogIn,
} from 'lucide-react';

interface StockAnalysisProps {
  analysis: StockAnalysisType;
}

export default function StockAnalysis({ analysis }: StockAnalysisProps) {
  const getConfidenceColor = (confidence: string) => {
    switch (confidence) {
      case 'HIGH':
        return 'text-green-600';
      case 'MEDIUM':
        return 'text-red-600';
      case 'LOW':
        return 'text-yellow-600';
      default:
        return 'text-yellow-600';
    }
  };

  return (
    <div className='bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden'>
      {/* Header */}
      <div className='bg-gradient-to-br from-gray-700 to-black px-6 py-4'>
        <div className='flex items-center justify-between'>
          <div>
            <h2 className='text-2xl font-bold text-white mb-1'>
              {analysis.symbol}
            </h2>
            <p className='text-blue-100 text-sm'>AI-Powered Stock Analysis</p>
          </div>
          <div className='px-4 py-2 font-bold text-lg text-white'>
            {analysis.currentPrice}
          </div>
        </div>
      </div>

      <div className='p-6 space-y-6'>
        {/* Price Overview */}
        <div className='grid grid-cols-3 gap-4'>
          <div className='bg-gray-50 rounded-lg p-4'>
            <div className='flex items-center gap-2 text-gray-600 text-sm mb-2'>
              <LogIn className='w-4 h-4' />
              Entry Price
            </div>
            <div className='text-xl font-bold text-gray-900'>
              ₹{analysis.currentPrice.toLocaleString('en-IN')}
            </div>
          </div>
          <div className='bg-green-50 rounded-lg p-4'>
            <div className='flex items-center gap-2 text-gray-600 text-sm mb-2'>
              <Target className='w-4 h-4' />
              Target Price
            </div>
            <div className='text-xl font-bold text-green-600'>
              ₹{analysis.targetPrice.toLocaleString('en-IN')}
            </div>
          </div>
          <div className='bg-red-50 rounded-lg p-4'>
            <div className='flex items-center gap-2 text-gray-600 text-sm mb-2'>
              <AlertTriangle className='w-4 h-4' />
              Stop Loss
            </div>
            <div className='text-xl font-bold text-red-600'>
              ₹{analysis.stopLoss.toLocaleString('en-IN')}
            </div>
          </div>
        </div>

        {/* Risk & Timeline */}
        <div className='grid grid-cols-3 gap-4'>
          <div className='bg-gray-50 rounded-lg p-4'>
            <div className='flex items-center gap-2 text-gray-600 text-sm mb-2'>
              <Shield className='w-4 h-4' />
              Confidence Level
            </div>
            <div
              className={`text-xl font-bold ${getConfidenceColor(analysis.confidenceLevel)}`}
            >
              {analysis.confidenceLevel}
            </div>
          </div>
          <div className='bg-gray-50 rounded-lg p-4'>
            <div className='flex items-center gap-2 text-gray-600 text-sm mb-2'>
              <TrendingUp className='w-4 h-4' />
              Potential Return
            </div>
            <div className='text-xl font-bold text-blue-600'>
              +{analysis.potentialReturn.toFixed(2)}%
            </div>
          </div>
          <div className='bg-gray-50 rounded-lg p-4'>
            <div className='flex items-center gap-2 text-gray-600 text-sm mb-2'>
              <Clock className='w-4 h-4' />
              Time Horizon
            </div>
            <div className='text-xl font-bold text-gray-900'>
              {analysis.timeHorizon}
            </div>
          </div>
        </div>

        {/* Technical Indicators */}
        <div>
          <div className='flex items-center gap-2 mb-3'>
            <BarChart3 className='w-5 h-5 text-gray-700' />
            <h3 className='font-semibold text-gray-900'>
              Technical Indicators
            </h3>
          </div>
          <div className='grid grid-cols-3 gap-4'>
            <div className='bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4'>
              <div className='text-sm text-gray-600 mb-1'>RSI</div>
              <div className='text-lg font-bold text-gray-900'>
                {analysis.technicalIndicators.rsi}
              </div>
            </div>
            <div className='bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-4'>
              <div className='text-sm text-gray-600 mb-1'>MACD</div>
              <div className='text-sm font-semibold text-gray-900'>
                {analysis.technicalIndicators.macd}
              </div>
            </div>
            <div className='bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4'>
              <div className='text-sm text-gray-600 mb-1'>Moving Avg</div>
              <div className='text-sm font-semibold text-gray-900'>
                {analysis.technicalIndicators.movingAverage}
              </div>
            </div>
          </div>
        </div>

        {/* Fundamentals */}
        <div>
          <div className='flex items-center gap-2 mb-3'>
            <Activity className='w-5 h-5 text-gray-700' />
            <h3 className='font-semibold text-gray-900'>Fundamentals</h3>
          </div>
          <div className='grid grid-cols-4 gap-4'>
            <div className='text-center bg-gray-50 rounded-lg p-3'>
              <div className='text-sm text-gray-600 mb-1'>P/E Ratio</div>
              <div className='text-lg font-bold text-gray-900'>
                {analysis.fundamentals.pe.toFixed(1)}
              </div>
            </div>
            <div className='text-center bg-gray-50 rounded-lg p-3'>
              <div className='text-sm text-gray-600 mb-1'>P/BV</div>
              <div className='text-lg font-bold text-gray-900'>
                {analysis.fundamentals.pbv.toFixed(1)}
              </div>
            </div>
            <div className='text-center bg-gray-50 rounded-lg p-3'>
              <div className='text-sm text-gray-600 mb-1'>ROE</div>
              <div className='text-lg font-bold text-gray-900'>
                {analysis.fundamentals.roe.toFixed(1)}%
              </div>
            </div>
            <div className='text-center bg-gray-50 rounded-lg p-3'>
              <div className='text-sm text-gray-600 mb-1'>Debt/Equity</div>
              <div className='text-lg font-bold text-gray-900'>
                {analysis.fundamentals.debtToEquity.toFixed(2)}
              </div>
            </div>
          </div>
        </div>

        {/* Reasons to Invest */}
        <div>
          <div className='flex items-center gap-2 mb-3'>
            <CheckCircle2 className='w-5 h-5 text-green-600' />
            <h3 className='font-semibold text-gray-900'>
              Key Investment Reasons
            </h3>
          </div>
          <ul className='space-y-2'>
            {analysis.reasons.map((reason, index) => (
              <li
                key={index}
                className='flex items-start gap-3 text-sm text-gray-700'
              >
                <CheckCircle2 className='w-4 h-4 text-green-500 flex-shrink-0 mt-0.5' />
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Risks */}
        <div>
          <div className='flex items-center gap-2 mb-3'>
            <XCircle className='w-5 h-5 text-red-600' />
            <h3 className='font-semibold text-gray-900'>Potential Risks</h3>
          </div>
          <ul className='space-y-2'>
            {analysis.risks.map((risk, index) => (
              <li
                key={index}
                className='flex items-start gap-3 text-sm text-gray-700'
              >
                <AlertTriangle className='w-4 h-4 text-red-500 flex-shrink-0 mt-0.5' />
                <span>{risk}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Place Order Button */}
        <button
          disabled
          className='w-full bg-gray-300 text-gray-500 font-semibold py-3 px-6 rounded-lg cursor-not-allowed flex items-center justify-center gap-2'
        >
          <ShoppingCart className='w-5 h-5' />
          Place Order (Coming Soon)
        </button>
        <p className='text-xs text-center text-gray-500 -mt-2'>
          Order placement feature will be available soon
        </p>
      </div>
    </div>
  );
}
