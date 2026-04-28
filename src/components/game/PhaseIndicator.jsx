import { motion, AnimatePresence } from 'framer-motion';

function PhaseIndicator({ phase, round }) {
  const isNight = phase === 'night';

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={phase}
        className={`flex items-center gap-3 px-5 py-3 rounded-2xl border ${
          isNight
            ? 'bg-blue-950/60 border-blue-900/60 text-blue-200'
            : 'bg-yellow-900/30 border-yellow-700/40 text-yellow-200'
        }`}
        initial={{ opacity: 0, y: -8, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 8, scale: 0.95 }}
        transition={{ duration: 0.4 }}
      >
        <span className="text-2xl">{isNight ? '🌙' : '☀️'}</span>
        <div>
          <p className="font-semibold text-sm">{isNight ? 'Gecə' : 'Gündüz'}</p>
          {round > 0 && <p className="text-xs opacity-70">{round}. tur</p>}
        </div>

        {isNight && (
          <div className="ml-auto flex gap-1">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="w-1 h-1 rounded-full bg-blue-400"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.5, delay: i * 0.3, repeat: Infinity }}
              />
            ))}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

export default PhaseIndicator;
