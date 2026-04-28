Firebase bağlantısını və Firestore strukturunu yoxla.

Aşağıdakıları yoxla:

1. `.env.local` faylında bütün bu dəyişənlər varmı?
   - VITE_FIREBASE_API_KEY
   - VITE_FIREBASE_AUTH_DOMAIN
   - VITE_FIREBASE_PROJECT_ID
   - VITE_FIREBASE_STORAGE_BUCKET
   - VITE_FIREBASE_MESSAGING_SENDER_ID
   - VITE_FIREBASE_APP_ID

2. `src/services/firebase.js` düzgün yaradılıbmı?
   - initializeApp çağırılıbmı?
   - auth, db, googleProvider export edilib?

3. Firestore `rooms` kolleksiyasında data sxemi düzgündür?
   - Bir test otağı yarat və strukturu yoxla
   - players array-i mövcuddur?
   - config.roles obyekti mövcuddur?

4. Google Auth işləyir?
   - Firebase consoleda Authentication → Google provider aktifdir?
   - Authorized domains-ə localhost əlavə edilib?
   - Netlify domain əlavə edilib? (deploy sonra)

Problemi tap və həll yolunu izah et.