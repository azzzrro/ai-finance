import { Mail, Bell, ChevronDown, User } from 'lucide-react';
import { Button } from './ui/button';

export default function Navbar() {
  return (
    <div className='flex justify-end items-center px-6 py-4 bg-white'>
      {/* Right Side: Icons and User Profile */}
      <div className='flex items-center gap-4'>
        {/* Mail Icon */}
        <Button variant='ghost' size='icon' className='relative'>
          <Mail className='h-5 w-5 text-gray-600' />
        </Button>

        {/* Notification Bell with Badge */}
        <Button variant='ghost' size='icon' className='relative'>
          <Bell className='h-5 w-5 text-gray-600' />
          <span className='absolute top-1 right-1 h-4 w-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center'>
            1
          </span>
        </Button>

        {/* Separator */}
        <div className='h-8 w-px bg-gray-300' />

        {/* User Profile */}
        <Button
          variant='ghost'
          className='flex items-center gap-3 hover:bg-gray-50'
        >
          <div className='w-8 h-8 rounded-full bg-black flex items-center justify-center text-white'>
            <User className='w-5 h-5' />
          </div>
          <span className='font-semibold text-gray-900'>Muhammed Azhar</span>
          <ChevronDown className='h-4 w-4 text-gray-600' />
        </Button>
      </div>
    </div>
  );
}
