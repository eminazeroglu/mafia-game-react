import { useRoom } from './useRoom';
import { useAuth } from './useAuth';

export function useGame(roomId) {
  const { room, loading, error } = useRoom(roomId);
  const { user } = useAuth();

  const currentPlayer = room?.players?.find(p => p.uid === user?.uid) || null;
  const isHost        = room?.hostId === user?.uid;
  const alivePlayers  = room?.players?.filter(p => p.isAlive) || [];
  const deadPlayers   = room?.players?.filter(p => !p.isAlive) || [];

  return {
    room,
    loading,
    error,
    currentPlayer,
    isHost,
    alivePlayers,
    deadPlayers,
  };
}

export default useGame;
