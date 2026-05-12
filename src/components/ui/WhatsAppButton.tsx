'use client';

import { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { FiX, FiMessageCircle } from 'react-icons/fi';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);
  const phone = '917870863410';
  const message = encodeURIComponent('Hello! I am interested in your wholesale clothing collection. Please share the catalog and minimum order details.');

  return (
    <div className="fixed bottom-6 right-6 z-[999] flex flex-col items-end gap-3">
      {/* Tooltip popup */}
      {showTooltip && (
        <div className="bg-white shadow-luxury-lg rounded-lg p-4 max-w-[220px] text-sm animate-scale-in border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="font-bold text-[#1B2A6B] text-sm">Chat with us!</span>
            <button onClick={() => setShowTooltip(false)} className="text-gray-400 hover:text-gray-600">
              <FiX size={14} />
            </button>
          </div>
          <p className="text-gray-500 text-xs mb-3 leading-relaxed">
            Get instant reply for wholesale inquiries, pricing & catalog.
          </p>
          <a
            href={`https://wa.me/${phone}?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#25D366] text-white px-3 py-2 text-xs font-bold w-full justify-center hover:bg-[#1ea855] transition-colors"
          >
            <FaWhatsapp size={16} /> Start Chat
          </a>
        </div>
      )}

      {/* Main button */}
      <a
        href={`https://wa.me/${phone}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        className="whatsapp-btn group"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp size={30} className="text-white" />
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full border-4 border-[#25D366] animate-ping opacity-30" />
      </a>
    </div>
  );
}
