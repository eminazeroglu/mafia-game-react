import { motion } from 'framer-motion';
import { ScrollText } from 'lucide-react';

function GameLog({ log = [] }) {
  const reversed = [...log].reverse();

  return (
    <div className="card-noir p-4">
      <div className="flex items-center gap-2 mb-3">
        <ScrollText size={16} className="text-gray-500" />
        <h3 className="text-sm font-semibold text-gray-300">Oyun Loqu</h3>
      </div>
      {reversed.length === 0 ? (
        <p className="text-gray-500 text-sm text-center py-4">Hadisə yoxdur.</p>
      ) : (
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {reversed.map((entry, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-xs text-gray-400 flex gap-2"
            >
              <span className="text-gray-600 whitespace-nowrap">
                {entry.round}. tur • {entry.phase === 'night' ? '🌙' : '☀️'}
              </span>
              <span>{entry.event}</span>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

export default GameLog;
