import { doc, getDoc } from 'firebase/firestore';

export function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export async function generateUniqueCode(db) {
  const code = generateRoomCode();
  const snap = await getDoc(doc(db, 'rooms', code));
  if (snap.exists()) return generateUniqueCode(db);
  return code;
}
