import { Copy, MessageCircle, Check } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';

function ShareLink({ roomId }) {
  const [copied, setCopied] = useState(false);
  const link = `${window.location.origin}/room/${roomId}`;
  const waText = `Mafia oyununa qoşul! 🎭\n${link}`;

  function copyLink() {
    navigator.clipboard.writeText(link).then(() => {
      setCopied(true);
      toast.success('Link kopyalandı!');
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function shareWhatsApp() {
    window.open(`https://wa.me/?text=${encodeURIComponent(waText)}`, '_blank');
  }

  return (
    <div className="card-noir p-4 space-y-3">
      <p className="text-xs text-gray-500 uppercase tracking-wider">Otaq Linki</p>
      <div className="flex gap-2">
        <div className="flex-1 bg-noir-700 rounded-lg px-3 py-2 text-sm text-gray-300 truncate font-mono">
          {link}
        </div>
        <button
          onClick={copyLink}
          className="px-3 py-2 bg-noir-600 hover:bg-noir-500 rounded-lg text-gray-300 hover:text-white transition-all flex items-center gap-1.5 text-sm"
        >
          {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
          {copied ? 'Kopyalandı' : 'Kopyala'}
        </button>
      </div>
      <button
        onClick={shareWhatsApp}
        className="w-full flex items-center justify-center gap-2 bg-green-800 hover:bg-green-700 text-white py-2.5 rounded-xl text-sm font-medium transition-colors"
      >
        <MessageCircle size={16} />
        WhatsApp-da Paylaş
      </button>
    </div>
  );
}

export default ShareLink;
