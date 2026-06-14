import {
  doc, getDoc, setDoc, updateDoc, arrayUnion, arrayRemove, serverTimestamp,
} from 'firebase/firestore';
import { db, auth } from './firebase';
import { generateUniqueCode } from '../utils/roomCode';

export async function createRoom(user) {
  const roomId = await generateUniqueCode(db);

  // displayName qeydiyyatdan dərhal sonra null ola bilər — auth.currentUser-dan al
  let hostName  = user.displayName;
  let hostPhoto = user.photoURL;
  if (!hostName && auth.currentUser?.uid === user.uid) {
    await auth.currentUser.reload();
    hostName  = auth.currentUser.displayName;
    hostPhoto = auth.currentUser.photoURL;
  }

  await setDoc(doc(db, 'rooms', roomId), {
    roomId,
    hostId:    user.uid,
    hostName:  hostName || 'İstifadəçi',
    hostPhoto: hostPhoto || null,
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

  // displayName qeydiyyatdan dərhal sonra null ola bilər — auth.currentUser-dan al
  let displayName = user.displayName;
  let photoURL    = user.photoURL;
  if (!displayName && auth.currentUser?.uid === user.uid) {
    await auth.currentUser.reload();
    displayName = auth.currentUser.displayName;
    photoURL    = auth.currentUser.photoURL;
  }

  const player = {
    uid:             user.uid,
    name:            displayName || 'İstifadəçi',
    photoURL:        photoURL || null,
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

// ─── DEV / TEST: fake oyunçular ──────────────────────────────────
// Yalnız development mühitində istifadə üçün — oyunu sürətli test etmək.
const FAKE_NAMES = [
  'Elvin', 'Nigar', 'Rəşad', 'Aysel', 'Murad', 'Leyla', 'Kamran', 'Günel',
  'Tural', 'Səbinə', 'Orxan', 'Lalə', 'Vüqar', 'Pərvanə', 'Elçin', 'Aytən',
];

function makeFakePlayer(index) {
  const name = FAKE_NAMES[index % FAKE_NAMES.length];
  const rand = Math.random().toString(36).slice(2, 8);
  return {
    uid:             `fake_${rand}`,
    name:            `${name} (bot)`,
    photoURL:        null,
    role:            null,
    isAlive:         true,
    cardOpened:      false,
    joinedAt:        new Date().toISOString(),
    eliminatedRound: null,
    eliminatedBy:    null,
    isFake:          true,
  };
}

// Otağa `count` qədər fake oyunçu əlavə et
export async function addFakePlayers(roomId, count = 1) {
  const roomRef = doc(db, 'rooms', roomId);
  const snap = await getDoc(roomRef);
  if (!snap.exists()) throw new Error('Otaq tapılmadı.');

  const room = snap.data();
  const start = room.players.length;
  const newPlayers = [];
  for (let i = 0; i < count; i++) {
    newPlayers.push(makeFakePlayer(start + i));
  }
  await updateDoc(roomRef, { players: [...room.players, ...newPlayers] });
}

// Bütün fake oyunçuları otaqdan sil
export async function clearFakePlayers(roomId) {
  const roomRef = doc(db, 'rooms', roomId);
  const snap = await getDoc(roomRef);
  if (!snap.exists()) return;

  const room = snap.data();
  await updateDoc(roomRef, {
    players: room.players.filter(p => !p.isFake),
  });
}
