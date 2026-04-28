import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Moon } from 'lucide-react';
import { ROLES } from '../../utils/roles';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

function RoleCard({ player, onOpen }) {
  const [expanded, setExpanded] = useState(false);

  const role = player?.role ? ROLES[player.role] : null;
  const isOpen   = player?.cardOpened;
  const isDead   = !player?.isAlive;

  if (!player) return null;

  if (!isOpen) {
    return (
      <motion.div
        className="relative w-full max-w-xs mx-auto rounded-3xl overflow-hidden"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        <div className="bg-gradient-to-br from-noir-700 to-noir-900 border border-noir-500 rounded-3xl p-8 text-center shadow-noir">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-noir-600 border-2 border-noir-500 flex items-center justify-center animate-pulse-slow">
            <span className="text-4xl">🎭</span>
          </div>
          <h3 className="font-display text-xl font-bold text-white mb-2">Rolun gizlidir</h3>
          <p className="text-gray-400 text-sm mb-6">Kartını aç və rolunu öyrən</p>
          <Button onClick={onOpen} variant="primary" size="lg" className="w-full">
            Kartı Aç
          </Button>
        </div>
        <div className="absolute inset-0 pointer-events-none rounded-3xl"
          style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(220,20,60,0.08) 0%, transparent 70%)' }}
        />
      </motion.div>
    );
  }

  return (
    <motion.div
      className="relative w-full max-w-xs mx-auto"
      initial={{ rotateY: -90, opacity: 0 }}
      animate={{ rotateY: 0, opacity: 1 }}
      transition={{ duration: 0.6, type: 'spring', stiffness: 120 }}
    >
      <div
        className={`rounded-3xl border p-6 shadow-noir relative overflow-hidden ${isDead ? 'opacity-50' : ''}`}
        style={{
          background: `linear-gradient(135deg, ${role?.color}18 0%, #12121A 60%)`,
          borderColor: `${role?.color}44`,
        }}
      >
        {isDead && (
          <div className="absolute inset-0 z-10 flex items-center justify-center rounded-3xl"
            style={{ background: 'rgba(10,10,15,0.75)', backdropFilter: 'blur(2px)' }}
          >
            <div className="text-center">
              <span className="text-4xl">💀</span>
              <p className="text-red-400 font-semibold mt-2">Oyundan çıxdın</p>
            </div>
          </div>
        )}

        <div className="text-center mb-4">
          <div
            className="w-20 h-20 mx-auto mb-3 rounded-full flex items-center justify-center text-5xl border-2"
            style={{ borderColor: `${role?.color}66`, background: `${role?.color}18` }}
          >
            {role?.emoji}
          </div>
          <h2 className="font-display text-2xl font-bold text-white">{role?.name}</h2>
          <p className="text-gray-400 text-sm mt-1">{role?.description}</p>
        </div>

        <div className="flex justify-center gap-2 mb-4">
          <Badge color={role?.color}>
            {role?.team === 'town' ? 'Şəhər' : role?.team === 'mafia' ? 'Mafia' : 'Neytral'}
          </Badge>
          {role?.nightAction && (
            <Badge color="#8888AA">
              <Moon size={10} className="mr-1" />Gecə gücü
            </Badge>
          )}
        </div>

        {role?.ability && (
          <div className="bg-noir-700 rounded-xl p-3 mb-3 text-sm text-gray-300">
            <span className="font-semibold text-white">Güc: </span>{role.ability}
          </div>
        )}

        {role?.nightActionDesc && (
          <div className="bg-noir-700 rounded-xl p-3 mb-3 text-sm text-blue-300">
            <span className="font-semibold text-blue-200">Gecə hərəkəti: </span>{role.nightActionDesc}
          </div>
        )}

        {role?.importantNote && (
          <div className="bg-yellow-900/30 border border-yellow-700/50 rounded-xl p-3 mb-3 text-sm text-yellow-300">
            {role.importantNote}
          </div>
        )}

        <button
          onClick={() => setExpanded(e => !e)}
          className="w-full flex items-center justify-between text-gray-400 hover:text-white text-sm py-2 transition-colors"
        >
          <span>Oyun Qaydaları</span>
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <ul className="space-y-1.5 mb-3 mt-2">
                {role?.rules?.map((rule, i) => (
                  <li key={i} className="text-xs text-gray-400 flex gap-2">
                    <span className="text-crimson-500 mt-0.5">•</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
              <div className="bg-noir-700 rounded-lg p-2.5 text-xs text-green-400 mb-2">
                <span className="font-semibold text-green-300">Qazanma: </span>{role?.winCondition}
              </div>
              <div className="bg-noir-700 rounded-lg p-2.5 text-xs text-gold-400">
                <span className="font-semibold text-gold-300">İpucu: </span>{role?.tips}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default RoleCard;
