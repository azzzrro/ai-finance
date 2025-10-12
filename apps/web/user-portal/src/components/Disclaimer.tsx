import { AlertTriangle } from 'lucide-react';

export default function Disclaimer() {
  return (
    <div className='bg-yellow-50 border-l-4 border-yellow-400 px-6 py-4'>
      <div className='flex items-center gap-3'>
        <AlertTriangle className='w-5 h-5 text-yellow-600 flex-shrink-0' />
        <p className='text-sm text-yellow-800 font-medium'>
          <strong>Disclaimer:</strong> This analysis is for informational
          purposes only and does not constitute financial advice. Please conduct
          your own research or consult with a financial advisor before making
          investment decisions.
        </p>
      </div>
    </div>
  );
}
