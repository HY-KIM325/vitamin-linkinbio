'use client';

import { useState } from 'react';
import { Mail } from 'lucide-react';
import InquiryModal from './InquiryModal';

export default function InquiryButton() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        className="w-full py-4 px-6 rounded-xl font-medium text-white transition-all duration-200 hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 mt-4"
        style={{ backgroundColor: 'var(--brand)' }}
      >
        <Mail className="w-5 h-5" />
        <span>문의하기</span>
      </button>

      <InquiryModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
}
