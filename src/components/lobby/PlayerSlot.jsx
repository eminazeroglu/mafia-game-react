import { motion } from 'framer-motion';
import { Crown, X } from 'lucide-react';
import Avatar from '../ui/Avatar';

function PlayerSlot({ player, isHost, index, onRemove }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="flex items-center gap-3 p-3 bg-noir-700 rounded-xl border border-noir-600"
    >
      <Avatar src={player.photoURL} name={player.name} size="sm" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-white truncate">{player.name}</p>
      </div>
      {isHost && (
        <div className="flex items-center gap-1 text-gold-400 text-xs">
          <Crown size={12} />
          <span>Host</span>
        </div>
      )}
      {onRemove && (
        <button
          onClick={onRemove}
          className="p-1.5 rounded-lg text-gray-600 hover:text-red-400 hover:bg-red-900/30 transition-all"
        >
          <X size={14} />
        </button>
      )}
    </motion.div>
  );
}

export default PlayerSlot;
