import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';
import { assignRoles } from '../utils/roleAssigner';

export async function startGame(roomId, players, config) {
  const assigned = assignRoles(players, config);

  // phase: null + round: 0 → host explicit olaraq "Gecəni Başlat" basana qədər heç bir faza yoxdur.
  // Canlı rejimdə host fiziki olaraq aparır → faza heç vaxt set olunmur, app-də phase indicator görsənmir.
  await updateDoc(doc(db, 'rooms', roomId), {
    players: assigned,
    status:  'playing',
    phase:   null,
    round:   0,
    log: [{
      round:     0,
      phase:     null,
      event:     'Oyun başladı. Rollar paylandı.',
      timestamp: new Date().toISOString(),
    }],
  });
}

export async function eliminatePlayer(roomId, playerUid, room, eliminatedBy) {
  const updatedPlayers = room.players.map(p => {
    if (p.uid !== playerUid) return p;
    return {
      ...p,
      isAlive:         false,
      eliminatedRound: room.round,
      eliminatedBy,
    };
  });

  const eliminated = room.players.find(p => p.uid === playerUid);
  const logEntry = {
    round:     room.round,
    phase:     room.phase,
    event:     `${eliminated?.name || 'Oyunçu'} oyundan çıxarıldı (${eliminatedBy === 'vote' ? 'səslə' : 'mafia tərəfindən'}).`,
    timestamp: new Date().toISOString(),
  };

  await updateDoc(doc(db, 'rooms', roomId), {
    players: updatedPlayers,
    log:     [...(room.log || []), logEntry],
  });
}

export async function changePhase(roomId, currentPhase, currentRound) {
  let newPhase, newRound;
  if (currentPhase === 'night') {
    newPhase = 'day';
    newRound = currentRound;
  } else {
    newPhase = 'night';
    newRound = currentRound + 1;
  }

  await updateDoc(doc(db, 'rooms', roomId), {
    phase: newPhase,
    round: newRound,
  });
}

export async function endGame(roomId, players) {
  const revealed = players.map(p => ({ ...p, cardOpened: true }));
  await updateDoc(doc(db, 'rooms', roomId), {
    status:  'finished',
    players: revealed,
    phase:   null,
  });
}

export async function openCard(roomId, playerUid, players) {
  const updated = players.map(p =>
    p.uid === playerUid ? { ...p, cardOpened: true } : p
  );
  await updateDoc(doc(db, 'rooms', roomId), { players: updated });
}
