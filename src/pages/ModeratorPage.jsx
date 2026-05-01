import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sword, Sun, Moon, Trophy, Eye, UserCog } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useGame } from '../hooks/useGame';
import { eliminatePlayer, changePhase, endGame } from '../services/game.service';
import { setModerator } from '../services/room.service';
import { saveRoomToHistory } from '../utils/roomHistory';
import PageWrapper from '../components/layout/PageWrapper';
import PhaseIndicator from '../components/game/PhaseIndicator';
import GameLog from '../components/game/GameLog';
import PlayerList from '../components/game/PlayerList';
import Avatar from '../components/ui/Avatar';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Badge from '../components/ui/Badge';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { ROLES } from '../utils/roles';
import toast from 'react-hot-toast';

function ModeratorPage() {
  const { roomId } = useParams();
  const { user }   = useAuth();
  const navigate   = useNavigate();
  const { room, loading, error, isHost } = useGame(roomId);

  const [confirmPlayer, setConfirmPlayer]   = useState(null);
  const [confirmEnd, setConfirmEnd]         = useState(false);
  const [acting, setActing]                 = useState(false);
  const [settingMod, setSettingMod]         = useState(false);

  useEffect(() => {
    if (!loading && room && !isHost) {
      navigate(`/room/${roomId}/game`);
    }
  }, [loading, room, isHost, roomId, navigate]);

  // Host history-ə yaz
  useEffect(() => {
    if (room && user && isHost) saveRoomToHistory(user.uid, roomId);
  }, [room?.roomId, user?.uid]);

  if (loading) return (
    <div className="min-h-screen bg-noir-900 flex items-center justify-center">
      <LoadingSpinner text="Yüklənir..." />
    </div>
  );

  if (error || !room) return (
    <div className="min-h-screen bg-noir-900 flex items-center justify-center text-red-400 px-4">
      <div className="text-center">
        <p>{error || 'Otaq tapılmadı'}</p>
        <Link to="/home" className="text-crimson-400 text-sm mt-4 block">Ana səhifəyə qayıt</Link>
      </div>
    </div>
  );

  const isFinished   = room.status === 'finished';
  const alivePlayers = room.players.filter(p => p.isAlive);
  const deadPlayers  = room.players.filter(p => !p.isAlive);

  // Oyun bitdikdən sonra nəticə ekranı
  if (isFinished) {
    return (
      <PageWrapper>
        <div className="space-y-5">
          <div className="flex items-center gap-3 mb-2">
            <Eye size={20} className="text-gold-400" />
            <h1 className="font-display text-xl font-bold text-white">Oyun Nəticəsi</h1>
          </div>
          <div className="card-noir p-4 text-center">
            <div className="text-4xl mb-2">🎭</div>
            <p className="text-gray-400 text-sm">Bütün rollar aşağıda göstərilir</p>
          </div>
          <PlayerList players={room.players} showRoles currentUid={user?.uid} />
          <GameLog log={room.log} />
          <Link to="/home">
            <Button variant="ghost" className="w-full">Ana Səhifəyə Qayıt</Button>
          </Link>
        </div>
      </PageWrapper>
    );
  }

  async function handleEliminate() {
    if (!confirmPlayer) return;
    setActing(true);
    try {
      await eliminatePlayer(roomId, confirmPlayer.uid, room, 'vote');
      toast.success(`${confirmPlayer.name} çıxarıldı.`);
      setConfirmPlayer(null);
    } catch (e) {
      toast.error(e.message);
    } finally {
      setActing(false);
    }
  }

  async function handlePhaseChange() {
    try {
      await changePhase(roomId, room.phase, room.round);
    } catch (e) {
      toast.error(e.message);
    }
  }

  async function handleSetModerator(uid) {
    setSettingMod(true);
    try {
      const isSame = room.moderatorUid === uid;
      await setModerator(roomId, isSame ? null : uid);
      toast.success(isSame ? 'Aparıcı silindi.' : 'Aparıcı təyin edildi!');
    } catch (e) {
      toast.error(e.message);
    } finally {
      setSettingMod(false);
    }
  }

  async function handleEndGame() {
    try {
      await endGame(roomId, room.players);
      toast.success('Oyun bitdi!');
      setConfirmEnd(false);
    } catch (e) {
      toast.error(e.message);
    }
  }

  return (
    <PageWrapper>
      <div className="space-y-5">
        <h1 className="font-display text-xl font-bold text-white">Aparıcı Paneli</h1>

        {/* Faza idarəsi yalnız app rejimində. Canlı rejimdə host fiziki aparır. */}
        {room.mode === 'app' && (
          <div className="flex items-center gap-3 flex-wrap">
            {room.phase ? (
              <>
                <PhaseIndicator phase={room.phase} round={room.round} />
                <Button onClick={handlePhaseChange} variant="ghost" size="sm">
                  {room.phase === 'night'
                    ? <><Sun size={14} /> Gündüzü Başlat</>
                    : <><Moon size={14} /> Növbəti Gecə</>}
                </Button>
              </>
            ) : (
              <Button onClick={handlePhaseChange} variant="primary" size="sm">
                <Moon size={14} /> Gecəni Başlat
              </Button>
            )}
          </div>
        )}

        {/* Sağ qalanlar — rolsuz */}
        <div className="card-noir p-4">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-3">
            Sağ qalanlar ({alivePlayers.length})
          </p>
          <div className="space-y-2">
            {alivePlayers.map(p => (
              <motion.div
                key={p.uid}
                className="flex items-center gap-3 p-2.5 bg-noir-700 rounded-xl border border-noir-600"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <Avatar src={p.photoURL} name={p.name} size="sm" />
                <p className="flex-1 text-sm font-medium text-white truncate">{p.name}</p>
                <button
                  onClick={() => setConfirmPlayer(p)}
                  className="p-2 rounded-lg bg-red-900/40 hover:bg-red-900/70 text-red-400 transition-colors"
                >
                  <Sword size={14} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Çıxarılanlar — aparıcı təyin et düyməsi ilə */}
        {deadPlayers.length > 0 && (
          <div className="card-noir p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs text-gray-500 uppercase tracking-wider">
                Çıxarılanlar ({deadPlayers.length})
              </p>
              <p className="text-xs text-gray-600">Aparıcı təyin et</p>
            </div>
            <div className="space-y-2">
              {deadPlayers.map(p => {
                const isMod = room.moderatorUid === p.uid;
                return (
                  <div
                    key={p.uid}
                    className={`flex items-center gap-3 p-2.5 rounded-xl border transition-colors ${
                      isMod
                        ? 'bg-gold-500/10 border-gold-500/40'
                        : 'bg-noir-700 border-noir-600 opacity-70'
                    }`}
                  >
                    <Avatar src={p.photoURL} name={p.name} size="sm" />
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium truncate ${isMod ? 'text-gold-300' : 'text-gray-400 line-through'}`}>
                        {p.name}
                      </p>
                      {isMod && (
                        <p className="text-xs text-gold-500">Aktiv aparıcı</p>
                      )}
                    </div>
                    <button
                      onClick={() => handleSetModerator(p.uid)}
                      disabled={settingMod}
                      className={`p-2 rounded-lg transition-all disabled:opacity-50 ${
                        isMod
                          ? 'bg-gold-500/20 text-gold-400 hover:bg-gold-500/30'
                          : 'bg-noir-600 text-gray-500 hover:text-gold-400 hover:bg-gold-500/10'
                      }`}
                      title={isMod ? 'Aparıcılığı ləğv et' : 'Aparıcı təyin et'}
                    >
                      <UserCog size={14} />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <GameLog log={room.log} />

        <Button
          onClick={() => setConfirmEnd(true)}
          variant="ghost"
          className="w-full border-red-900/50 text-red-400 hover:text-red-300"
        >
          <Trophy size={16} /> Oyunu Bitir
        </Button>
      </div>

      <Modal open={!!confirmPlayer} onClose={() => setConfirmPlayer(null)}>
        <div className="text-center mb-4">
          <p className="text-lg mb-1">⚠️</p>
          <h3 className="font-semibold text-white mb-1">Oyunçunu çıxar?</h3>
          <p className="text-gray-400 text-sm">
            <span className="text-white font-medium">{confirmPlayer?.name}</span> oyundan çıxarılacaq.
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setConfirmPlayer(null)} variant="ghost" className="flex-1">Ləğv et</Button>
          <Button onClick={handleEliminate} loading={acting} variant="danger" className="flex-1">Çıxar</Button>
        </div>
      </Modal>

      <Modal open={confirmEnd} onClose={() => setConfirmEnd(false)}>
        <div className="text-center mb-4">
          <p className="text-lg mb-1">🏆</p>
          <h3 className="font-semibold text-white mb-1">Oyunu bitir?</h3>
          <p className="text-gray-400 text-sm">
            Bütün oyunçuların rolları açılacaq. Sən də ilk dəfə rolları görəcəksən.
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setConfirmEnd(false)} variant="ghost" className="flex-1">Ləğv et</Button>
          <Button onClick={handleEndGame} variant="primary" className="flex-1">Bitir və Göstər</Button>
        </div>
      </Modal>
    </PageWrapper>
  );
}

export default ModeratorPage;
