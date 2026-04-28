import { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useGame } from '../hooks/useGame';
import { openCard } from '../services/game.service';
import PageWrapper from '../components/layout/PageWrapper';
import RoleCard from '../components/game/RoleCard';
import PlayerList from '../components/game/PlayerList';
import PhaseIndicator from '../components/game/PhaseIndicator';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Button from '../components/ui/Button';
import toast from 'react-hot-toast';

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
          {room.phase && <PhaseIndicator phase={room.phase} round={room.round} />}
          {isHost && (
            <Link to={`/room/${roomId}/moderator`}>
              <Button variant="ghost" size="sm">🎛️ Panel</Button>
            </Link>
          )}
        </div>

        <RoleCard player={currentPlayer} onOpen={handleOpenCard} />

        <div className="card-noir p-4">
          <PlayerList
            players={room.players}
            showRoles={room.status === 'finished'}
            currentUid={user?.uid}
          />
        </div>
      </div>
    </PageWrapper>
  );
}

export default GamePage;
