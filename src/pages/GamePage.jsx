import { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { useGame } from '../hooks/useGame';
import { openCard } from '../services/game.service';
import PageWrapper from '../components/layout/PageWrapper';
import RoleCard from '../components/game/RoleCard';
import PlayerList from '../components/game/PlayerList';
import PhaseIndicator from '../components/game/PhaseIndicator';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { ROLES } from '../utils/roles';
import { saveRoomToHistory } from '../utils/roomHistory';
import Avatar from '../components/ui/Avatar';
import toast from 'react-hot-toast';

// Aparıcı görünüşü — bütün rollar açıq
function ModeratorView({ room }) {
  const alive = room.players.filter(p => p.isAlive);
  const dead  = room.players.filter(p => !p.isAlive);

  return (
    <PageWrapper>
      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xl">👑</span>
          <div>
            <h1 className="font-display text-lg font-bold text-white">Aparıcı Görünüşü</h1>
            <p className="text-xs text-gold-400">Bütün rollar sənin üçün açıqdır</p>
          </div>
        </div>

        {room.mode === 'app' && room.phase && (
          <PhaseIndicator phase={room.phase} round={room.round} />
        )}

        <div className="card-noir p-4">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-3">
            Sağ qalanlar ({alive.length})
          </p>
          <div className="space-y-2">
            {alive.map((p, i) => {
              const role = p.role ? ROLES[p.role] : null;
              return (
                <motion.div
                  key={p.uid}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-center gap-3 p-2.5 bg-noir-700 rounded-xl border border-noir-600"
                >
                  <Avatar src={p.photoURL} name={p.name} size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{p.name}</p>
                    {role && (
                      <p className="text-xs text-gray-500">{role.emoji} {role.name}</p>
                    )}
                  </div>
                  {role && <Badge color={role.color}>{role.name}</Badge>}
                </motion.div>
              );
            })}
          </div>
        </div>

        {dead.length > 0 && (
          <div className="card-noir p-4 opacity-60">
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-3">
              Çıxarılanlar ({dead.length})
            </p>
            <div className="space-y-2">
              {dead.map(p => {
                const role = p.role ? ROLES[p.role] : null;
                return (
                  <div key={p.uid} className="flex items-center gap-3 p-2.5 bg-noir-700 rounded-xl border border-noir-600">
                    <Avatar src={p.photoURL} name={p.name} size="sm" />
                    <p className="flex-1 text-sm text-gray-400 line-through truncate">{p.name}</p>
                    {role && <Badge color={role.color}>{role.name}</Badge>}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </PageWrapper>
  );
}

function GamePage() {
  const { roomId }   = useParams();
  const { user }     = useAuth();
  const navigate     = useNavigate();
  const { room, loading, error, currentPlayer, isHost } = useGame(roomId);

  // Host oyunçu deyil — moderator panelinə yönləndir
  useEffect(() => {
    if (!loading && room && isHost && room.status === 'playing') {
      navigate(`/room/${roomId}/moderator`, { replace: true });
    }
  }, [loading, room, isHost, roomId, navigate]);

  // Otaqda olduğu təsdiqləndikdə history-ə yaz
  useEffect(() => {
    if (!room || !user) return;
    const isMember = room.players.some(p => p.uid === user.uid);
    if (isMember || isHost) saveRoomToHistory(user.uid, roomId);
  }, [room?.roomId, user?.uid]);

  if (loading) return (
    <div className="min-h-screen bg-noir-900 flex items-center justify-center">
      <LoadingSpinner text="Oyun yüklənir..." />
    </div>
  );

  if (error || !room) return (
    <div className="min-h-screen bg-noir-900 flex items-center justify-center text-red-400 text-center px-4">
      <div>
        <p>{error || 'Otaq tapılmadı'}</p>
        <Link to="/home" className="text-crimson-400 text-sm mt-4 block">Ana səhifəyə qayıt</Link>
      </div>
    </div>
  );

  // Oyun bitdi — hamı rolları görür
  if (room.status === 'finished') {
    return (
      <PageWrapper>
        <div className="text-center py-8">
          <div className="text-5xl mb-4">🎭</div>
          <h2 className="font-display text-2xl font-bold text-white mb-2">Oyun Bitdi!</h2>
          <p className="text-gray-400 mb-6">Hər kəsin rolu açıqlandı</p>
          <PlayerList players={room.players} showRoles currentUid={user?.uid} />
          <Link to="/home" className="block mt-6">
            <Button variant="ghost" className="w-full">Ana Səhifəyə Qayıt</Button>
          </Link>
        </div>
      </PageWrapper>
    );
  }

  // Təyin edilmiş aparıcı — bütün rolları görür
  const isDesignatedMod = room.moderatorUid === user?.uid;
  if (isDesignatedMod) {
    return <ModeratorView room={room} />;
  }

  async function handleOpenCard() {
    try {
      await openCard(roomId, user.uid, room.players);
    } catch (e) {
      toast.error(e.message);
    }
  }

  return (
    <PageWrapper>
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          {room.mode === 'app' && room.phase && <PhaseIndicator phase={room.phase} round={room.round} />}
        </div>

        <RoleCard player={currentPlayer} onOpen={handleOpenCard} />

        <div className="card-noir p-4">
          <PlayerList
            players={room.players}
            showRoles={false}
            currentUid={user?.uid}
          />
        </div>
      </div>
    </PageWrapper>
  );
}

export default GamePage;
