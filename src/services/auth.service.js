import {
  signInWithPopup,
  signOut,
  updateProfile,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  fetchSignInMethodsForEmail,
} from 'firebase/auth';
import { auth, googleProvider } from './firebase';

const toEmail = (username) => `${username.trim().toLowerCase()}@mafia.game`;

export async function loginWithGoogle() {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function registerWithUsername(name, username, password) {
  const email = toEmail(username);
  const result = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(result.user, { displayName: name.trim() });
  return result.user;
}

export async function loginWithUsername(username, password) {
  const email = toEmail(username);
  const result = await signInWithEmailAndPassword(auth, email, password);
  return result.user;
}

export async function isUsernameTaken(username) {
  const email = toEmail(username);
  const methods = await fetchSignInMethodsForEmail(auth, email);
  return methods.length > 0;
}

export async function logout() {
  await signOut(auth);
}

export async function updateDisplayName(name) {
  await updateProfile(auth.currentUser, { displayName: name });
}

export function extractUsername(user) {
  if (!user?.email) return '';
  if (user.email.endsWith('@mafia.game')) {
    return user.email.replace('@mafia.game', '');
  }
  return user.displayName || user.email.split('@')[0];
}
