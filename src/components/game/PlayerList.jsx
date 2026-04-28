import { motion } from 'framer-motion';
import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';
import { ROLES } from '../../utils/roles';

function PlayerList({ players = [], showRoles = false, currentUid = '' }) {
  const alive = players.filter(p => p.isAlive);
  const dead  = players.filter(p => !p.isAlive);

  return (
    <div className="space-y-4">
      {alive.length > 0 && (
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Sağ qalanlar ({alive.length})</p>
          <div className="space-y-2">
            {alive.map((p, i) => (
              <PlayerRow key={p.uid} player={p} index={i} showRoles={showRoles} isSelf={p.uid === currentUid} />
            ))}
          </div>
        </div>
      )}

      {dead.length > 0 && (
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Çıxarılanlar ({dead.length})</p>
          <div className="space-y-2 opacity-60">
            {dead.map((p, i) => (
              <PlayerRow key={p.uid} player={p} index={i} showRoles={showRoles} isDead isSelf={p.uid === currentUid} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function PlayerRow({ player, showRoles, isDead = false, isSelf = false }) {
  const role = player.role ? ROLES[player.role] : null;

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className={`flex items-center gap-3 p-2.5 rounded-xl border ${
        isSelf ? 'border-crimson-500/40 bg-crimson-500/5' : 'border-noir-600 bg-noir-800'
      } ${isDead ? 'opacity-60' : ''}`}
    >
      <div className="relative">
        <Avatar src={player.photoURL} name={player.name} size="sm" />
        {isDead && (
          <span className="absolute -bottom-0.5 -right-0.5 text-xs">💀</span>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-white truncate">
          {player.name} {isSelf && <span className="text-crimson-400 text-xs">(sən)</span>}
        </p>
        {showRoles && role && (
          <p className="text-xs text-gray-500">{role.emoji} {role.name}</p>
        )}
      </div>
      {showRoles && role && (
        <Badge color={role.color}>{role.name}</Badge>
      )}
    </motion.div>
  );
}

export default PlayerList;
