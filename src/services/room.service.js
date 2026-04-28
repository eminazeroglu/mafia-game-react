import {
  doc, getDoc, setDoc, updateDoc, arrayUnion, arrayRemove, serverTimestamp,
} from 'firebase/firestore';
import { db } from './firebase';
import { generateUniqueCode } from '../utils/roomCode';

export async function createRoom(user) {
  const roomId = await generateUniqueCode(db);

  await setDoc(doc(db, 'rooms', roomId), {
    roomId,
    hostId:    user.uid,
    hostName:  user.displayName,
    hostPhoto: user.photoURL,
    createdAt: serverTimestamp(),
    status:    'lobby',
    mode:      'live',
    pin:       null,
    config: {
      maxPlayers: 8,
      roles: {
        mafia:      1,
        don_mafia:  1,
        konsilvere: 0,
        komissar:   1,
        hekim:      1,
        kamikaze:   0,
        mayor:      0,
        agent:      0,
        manyak:     0,
        joker:      0,
      },
    },
    players:      [],
    moderatorUid: null,
    phase:        null,
    round:        0,
    log:          [],
  });

  return roomId;
}

export async function joinRoom(roomId, user) {
  const roomRef = doc(db, 'rooms', roomId);
  const snap = await getDoc(roomRef);
  if (!snap.exists()) throw new Error('Otaq tapılmadı.');

  const room = snap.data();
  const already = room.players.find(p => p.uid === user.uid);
  if (already) return;

  const player = {
    uid:             user.uid,
    name:            user.displayName,
    photoURL:        user.photoURL,
    role:            null,
    isAlive:         true,
    cardOpened:      false,
    joinedAt:        new Date().toISOString(),
    eliminatedRound: null,
    eliminatedBy:    null,
  };

  await updateDoc(roomRef, { players: arrayUnion(player) });
}

export async function leaveRoom(roomId, uid) {
  const roomRef = doc(db, 'rooms', roomId);
  const snap = await getDoc(roomRef);
  if (!snap.exists()) return;

  const room = snap.data();
  const player = room.players.find(p => p.uid === uid);
  if (!player) return;

  await updateDoc(roomRef, { players: arrayRemove(player) });
}

export async function updateConfig(roomId, config) {
  await updateDoc(doc(db, 'rooms', roomId), { config });
}

export async function updateMode(roomId, mode) {
  await updateDoc(doc(db, 'rooms', roomId), { mode });
}

export async function setRoomPin(roomId, pin) {
  await updateDoc(doc(db, 'rooms', roomId), { pin: pin || null });
}

export async function setModerator(roomId, uid) {
  await updateDoc(doc(db, 'rooms', roomId), { moderatorUid: uid || null });
}
