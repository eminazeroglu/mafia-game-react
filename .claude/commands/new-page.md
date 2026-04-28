Yeni bir React səhifəsi yarat.

Səhifə adı: $ARGUMENTS

Qaydalar:
- Faylı `src/pages/` qovluğuna yarat
- Adlandırma: [Ad]Page.jsx (məs: GameOverPage.jsx)

- Səhifənin əvvəlində yoxla:
  - useAuth() hook ilə user login-dirmi?
  - Login deyilsə → navigate('/') ilə redirect et

- Firestore data lazımdırsa:
  - useRoom() hook istifadə et
  - onSnapshot ilə real-time listener qur
  - useEffect cleanup funksiyası mütləq yazılsın

- Loading vəziyyəti mütləq olsun:
  - data yüklənirsə → LoadingSpinner komponenti göstər

- Səhifənin layout-u:
  - Tam ekran: min-h-screen bg-noir-900
  - Padding: px-4 py-6 (mobil üçün)
  - Mərkəzləşdirmə: max-w-md mx-auto (mobil-first)

- App.jsx-də route əlavə etməyi unutma