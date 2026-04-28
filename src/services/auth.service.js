import { signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import { auth, googleProvider } from './firebase';

export async function loginWithGoogle() {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function logout() {
  await signOut(auth);
}

export async function updateDisplayName(name) {
  await updateProfile(auth.currentUser, { displayName: name });
}
