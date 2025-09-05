import { useState } from 'react';
import { Phone, MessageCircle, X } from 'lucide-react';

export default function StickyButton() {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleCall = () => {
    window.location.href = 'tel:+1555NYCSEO';
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent('Hi! I\'m interested in Local SEO services for my NYC business. Can you help me get more customers?');
    window.open(`https://wa.me/1555NYCSEO?text=${message}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Expanded Menu */}
      {isExpanded && (
        <div className="mb-4 space-y-3 animate-in slide-in-from-bottom-2 fade-in duration-300">
          <button
            onClick={handleCall}
            className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105"
          >
            <Phone className="h-5 w-5" />
            <span className="font-semibold">Call Now</span>
          </button>
          
          <button
            onClick={handleWhatsApp}
            className="flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white px-4 py-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105"
          >
            <MessageCircle className="h-5 w-5" />
            <span className="font-semibold">WhatsApp</span>
          </button>
        </div>
      )}

      {/* Main Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`
          flex items-center justify-center w-14 h-14 rounded-full shadow-2xl transition-all duration-300 hover:scale-110
          ${isExpanded 
            ? 'bg-red-500 hover:bg-red-600' 
            : 'bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600'
          }
        `}
      >
        {isExpanded ? (
          <X className="h-6 w-6 text-white" />
        ) : (
          <Phone className="h-6 w-6 text-white animate-pulse" />
        )}
      </button>

      {/* Pulse Animation */}
      {!isExpanded && (
        <div className="absolute inset-0 rounded-full bg-blue-400 animate-ping opacity-20"></div>
      )}
    </div>
  );
}