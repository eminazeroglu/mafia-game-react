import { useState, useEffect, useRef } from 'react';
import { Info, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ROLES, RECOMMENDED_CONFIGS } from '../../utils/roles';
import { updateConfig } from '../../services/room.service';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import Badge from '../ui/Badge';
import toast from 'react-hot-toast';

const ROLE_KEYS = ['mafia', 'don_mafia', 'konsilvere', 'komissar', 'hekim', 'kamikaze', 'mayor', 'agent', 'manyak', 'joker'];

function RoleInfoModal({ role, open, onClose }) {
  const [rulesOpen, setRulesOpen] = useState(false);

  useEffect(() => {
    if (!open) setRulesOpen(false);
  }, [open]);

  if (!role) return null;

  const teamLabel = role.team === 'town' ? 'Şəhər' : role.team === 'mafia' ? 'Mafia' : 'Neytral';

  return (
    <Modal open={open} onClose={onClose}>
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
            style={{ background: `${role.color}20`, border: `1px solid ${role.color}40` }}
          >
            {role.emoji}
          </div>
          <div>
            <h3 className="font-display text-lg font-bold text-white">{role.name}</h3>
            <Badge color={role.color}>{teamLabel}</Badge>
          </div>
        </div>

        <p className="text-gray-400 text-sm leading-relaxed">{role.description}</p>

        {role.ability && (
          <div className="bg-noir-700 rounded-xl p-3 text-sm">
            <p className="text-gray-500 text-xs mb-1 uppercase tracking-wider">Güc</p>
            <p className="text-gray-200">{role.ability}</p>
          </div>
        )}

        {role.nightActionDesc && (
          <div className="bg-blue-950/50 border border-blue-900/50 rounded-xl p-3 text-sm">
            <p className="text-blue-400 text-xs mb-1 uppercase tracking-wider">Gecə hərəkəti</p>
            <p className="text-blue-200">{role.nightActionDesc}</p>
          </div>
        )}

        {role.importantNote && (
          <div className="bg-yellow-900/30 border border-yellow-700/50 rounded-xl p-3 text-sm text-yellow-300">
            {role.importantNote}
          </div>
        )}

        <button
          onClick={() => setRulesOpen(v => !v)}
          className="w-full flex items-center justify-between text-gray-400 hover:text-white text-sm py-1 transition-colors"
        >
          <span>Qaydalar</span>
          {rulesOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>

        <AnimatePresence>
          {rulesOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <ul className="space-y-1.5">
                {role.rules?.map((r, i) => (
                  <li key={i} className="text-xs text-gray-400 flex gap-2">
                    <span className="text-crimson-500 mt-0.5 flex-shrink-0">•</span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="bg-green-900/20 rounded-xl p-3 text-xs text-green-400">
          <span className="font-semibold text-green-300">Qazanma: </span>{role.winCondition}
        </div>

        <div className="bg-gold-500/10 rounded-xl p-3 text-xs text-gold-400">
          <span className="font-semibold text-gold-300">İpucu: </span>{role.tips}
        </div>
      </div>
    </Modal>
  );
}

function RoomConfig({ room }) {
  const [config, setConfig]       = useState(room?.config || { maxPlayers: 8, roles: {} });
  const [saving, setSaving]       = useState(false);
  const [infoRole, setInfoRole]   = useState(null);
  const isLocallyModifiedRef      = useRef(false);

  // Yadda saxlanmamış local dəyişikliklər varsa — mode/pin/snapshot zamanı qorunur.
  useEffect(() => {
    if (!room?.config) return;
    if (isLocallyModifiedRef.current) return;
    setConfig(room.config);
  }, [room?.config]);

  const playerCount  = room?.players?.length || 0;
  const totalRoles   = ROLE_KEYS.reduce((s, k) => s + (config.roles[k] || 0), 0);
  const citizenCount = Math.max(0, playerCount - totalRoles);
  const totalCards   = totalRoles + citizenCount;
  const isValid      = totalCards === playerCount && playerCount >= 2;

  function change(roleKey, delta) {
    isLocallyModifiedRef.current = true;
    setConfig(prev => ({
      ...prev,
      roles: {
        ...prev.roles,
        [roleKey]: Math.max(0, (prev.roles[roleKey] || 0) + delta),
      },
    }));
  }

  function applyRecommended() {
    isLocallyModifiedRef.current = true;
    const rec = RECOMMENDED_CONFIGS[playerCount] || RECOMMENDED_CONFIGS[6];
    setConfig(prev => ({ ...prev, roles: rec }));
  }

  async function save() {
    if (!isValid) return;
    setSaving(true);
    try {
      await updateConfig(room.roomId, config);
      isLocallyModifiedRef.current = false;
      toast.success('Konfiqurasiya saxlanıldı!');
    } catch (e) {
      toast.error('Xəta: ' + e.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="card-noir p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-white">Rol Konfiqurasiyası</h3>
        <button
          onClick={applyRecommended}
          className="text-xs text-crimson-400 hover:text-crimson-300 transition-colors"
        >
          Tövsiyə olunan
        </button>
      </div>

      <div className="space-y-1">
        {ROLE_KEYS.map(key => {
          const roleData = ROLES[key.toUpperCase()];
          if (!roleData) return null;

          return (
            <div key={key} className="flex items-center gap-2 py-1.5">
              <span className="text-base w-5 text-center">{roleData.emoji}</span>
              <span className="flex-1 text-sm text-gray-300">{roleData.name}</span>
              <button
                onClick={() => setInfoRole(roleData)}
                className="p-1 rounded-lg text-gray-600 hover:text-gray-300 hover:bg-noir-600 transition-all"
              >
                <Info size={13} />
              </button>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => change(key, -1)}
                  disabled={!config.roles[key]}
                  className="w-7 h-7 rounded-lg bg-noir-600 hover:bg-noir-500 text-white disabled:opacity-30 text-lg flex items-center justify-center transition-colors"
                >
                  −
                </button>
                <span className="w-5 text-center font-semibold text-white text-sm">
                  {config.roles[key] || 0}
                </span>
                <button
                  onClick={() => change(key, 1)}
                  className="w-7 h-7 rounded-lg bg-noir-600 hover:bg-noir-500 text-white text-lg flex items-center justify-center transition-colors"
                >
                  +
                </button>
              </div>
            </div>
          );
        })}

        {/* Vətəndaş — avtomatik hesablanır */}
        <div className="flex items-center gap-2 py-1.5 mt-1 pt-3 border-t border-noir-600">
          <span className="text-base w-5 text-center">{ROLES.VATANDAS.emoji}</span>
          <span className="flex-1 text-sm text-gray-300">{ROLES.VATANDAS.name}</span>
          <button
            onClick={() => setInfoRole(ROLES.VATANDAS)}
            className="p-1 rounded-lg text-gray-600 hover:text-gray-300 hover:bg-noir-600 transition-all"
          >
            <Info size={13} />
          </button>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500 mr-1">avtomatik</span>
            <span
              className="w-7 h-7 rounded-lg bg-noir-700 border border-noir-500 text-gray-400 text-sm font-semibold flex items-center justify-center"
            >
              {citizenCount}
            </span>
          </div>
        </div>
      </div>

      <div className={`p-3 rounded-xl text-sm ${isValid ? 'bg-green-900/30 text-green-400' : 'bg-yellow-900/30 text-yellow-400'}`}>
        <p>Cəmi: {totalCards} / {playerCount} kart</p>
        {!isValid && <p className="text-xs mt-1">⚠️ Kart sayı oyunçu sayına bərabər olmalıdır</p>}
      </div>

      <Button onClick={save} loading={saving} disabled={!isValid} className="w-full">
        Yadda Saxla
      </Button>

      <RoleInfoModal
        role={infoRole}
        open={!!infoRole}
        onClose={() => setInfoRole(null)}
      />
    </div>
  );
}

export default RoomConfig;
