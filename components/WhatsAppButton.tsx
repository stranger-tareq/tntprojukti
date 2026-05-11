'use client';

import { WhatsAppIcon } from './WhatsAppIcon';
import { motion } from 'motion/react';
import Link from 'next/link';

export default function WhatsAppButton() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, type: "spring" }}
      className="fixed bottom-6 right-6 z-50"
    >
      <Link
        href="https://wa.me/8801572177768"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 bg-green-500 text-white rounded-full shadow-2xl hover:bg-green-600 hover:scale-110 transition-all duration-300 relative group"
      >
        <WhatsAppIcon className="w-7 h-7" />
        
        {/* Tooltip */}
        <span className="absolute right-full mr-4 bg-gray-900 text-white text-xs font-semibold py-1.5 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Chat with us
          <span className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 border-4 border-transparent border-l-gray-900"></span>
        </span>
        
        {/* Ping animation backdrop */}
        <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20 -z-10"></span>
      </Link>
    </motion.div>
  );
}
