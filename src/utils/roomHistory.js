const key = (uid) => `mafia_rooms_${uid}`;

export function saveRoomToHistory(uid, roomId) {
  const list = getRoomHistory(uid).filter(id => id !== roomId);
  localStorage.setItem(key(uid), JSON.stringify([roomId, ...list].slice(0, 10)));
}

export function getRoomHistory(uid) {
  try {
    return JSON.parse(localStorage.getItem(key(uid)) || '[]');
  } catch {
    return [];
  }
}

export function removeRoomFromHistory(uid, roomId) {
  const list = getRoomHistory(uid).filter(id => id !== roomId);
  localStorage.setItem(key(uid), JSON.stringify(list));
}
