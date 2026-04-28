# 🎭 MAFIA GAME — CLAUDE.md

> Bu fayl Claude Code tərəfindən avtomatik oxunur. Layihənin tam texniki sənədi, qaydaları və instruksiyaları burada birləşdirilmişdir. Hər şeyi bu fayla görə yarat. Heç vaxt bu fayldan kənara çıxma.

---

## 📋 MÜNDƏRİCAT

1. [Layihə Haqqında](#layihə-haqqında)
2. [Texnologiya Stack](#texnologiya-stack)
3. [Claude Code Qaydaları](#claude-code-qaydaları)
4. [Folder Strukturu](#folder-strukturu)
5. [Firebase Setup](#firebase-setup)
6. [Environment Variables](#environment-variables)
7. [Routing](#routing)
8. [Oyun Rolları](#oyun-rolları)
9. [Firestore Sxemi](#firestore-sxemi)
10. [Komponentlər](#komponentlər)
11. [Səhifələr](#səhifələr)
12. [Servis Funksiyaları](#servis-funksiyaları)
13. [Dizayn Sistemi](#dizayn-sistemi)
14. [Mərhələ Planı](#mərhələ-planı)
15. [Xüsusi Qaydalar](#xüsusi-qaydalar)

---

## LAYİHƏ HAQQINDA

**Ad:** Mafia Party Game Web App
**Məqsəd:** Dostlar bir yerə yığışanda Mafia oyununu asanlaşdırmaq. Kağız-qələm əvəzinə hər kəs öz telefonunda rolunu görür.

**Əsas Funksionallıq:**
- Google ilə giriş
- Otaq yarat → link paylaş (WhatsApp)
- Oyunçular linkə daxil olur
- Host konfiqurasiya edir → oyunu başladır
- Hər oyunçuya avtomatik rol paylanır
- Hər kəs öz kartını animasiyalı şəkildə açır
- Aparıcı (host) oyunu idarə edir
- Oyun qaydaları bölməsi

---

## TEXNOLOGIYA STACK

```
Frontend:     React 18 + Vite
Styling:      Tailwind CSS v3
Routing:      React Router DOM v6
Backend/DB:   Firebase v10 (Firestore + Auth)
Auth:         Firebase Google Authentication
Deployment:   Netlify
Animasiya:    Framer Motion
İkonlar:      Lucide React
Bildirişlər:  React Hot Toast
```

**Package.json dependencies:**
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.22.0",
    "firebase": "^10.8.0",
    "framer-motion": "^11.0.0",
    "lucide-react": "^0.344.0",
    "react-hot-toast": "^2.4.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.0",
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0",
    "vite": "^5.1.0"
  }
}
```

---

## CLAUDE CODE QAYDAЛARI

> Bu bölmə Claude Code-un davranışını idarə edir. Hər zaman bu qaydalara riayət et.

### Ümumi Qaydalar:
- Hər mərhələni tam bitir, sonra növbətiyə keç
- Heç vaxt yarımçıq fayl buraxma
- Hər faylı yaratdıqdan sonra `npm run dev` ilə yoxla
- Xəta çıxarsa — həmin anda düzəlt, davam etmə
- `console.log` yazma — React Hot Toast istifadə et
- Hardcoded string yazma — `constants.js`-dən al

### Kod Standartları:
- Functional components, hooks
- Named export deyil — `export default`
- Hər `useEffect`-də cleanup funksiyası
- Loading + error state hər yerdə
- PropTypes ilə props dokumentasiyası
- Async/await — `.then()` yox

### Fayl Yaratma Qaydası:
```
1. Əvvəlcə utils/ və services/ faylları
2. Sonra hooks/
3. Sonra components/ui/
4. Sonra components/game/ və components/lobby/
5. Ən sonda pages/
```

### Qadağan Olan Şeylər:
- Firebase config-i koda yazmaq — mütləq .env-dən
- CSS faylı yaratmaq — yalnız Tailwind
- Class component — yalnız functional
- `any` tipindən istifadə
- `!important` CSS
- `rm -rf` əmri

---

## FOLDER STRUKTURU

```
mafia-game/
├── public/
│   └── favicon.ico
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Badge.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── Timer.jsx
│   │   │   ├── Avatar.jsx
│   │   │   └── LoadingSpinner.jsx
│   │   ├── game/
│   │   │   ├── RoleCard.jsx
│   │   │   ├── PlayerList.jsx
│   │   │   ├── PhaseIndicator.jsx
│   │   │   └── GameLog.jsx
│   │   ├── lobby/
│   │   │   ├── RoomConfig.jsx
│   │   │   ├── PlayerSlot.jsx
│   │   │   └── ShareLink.jsx
│   │   └── layout/
│   │       ├── Navbar.jsx
│   │       └── PageWrapper.jsx
│   ├── pages/
│   │   ├── LandingPage.jsx
│   │   ├── HomeDashboard.jsx
│   │   ├── LobbyPage.jsx
│   │   ├── GamePage.jsx
│   │   ├── ModeratorPage.jsx
│   │   └── RulesPage.jsx
│   ├── hooks/
│   │   ├── useAuth.js
│   │   ├── useRoom.js
│   │   ├── useGame.js
│   │   └── useTimer.js
│   ├── services/
│   │   ├── firebase.js
│   │   ├── auth.service.js
│   │   ├── room.service.js
│   │   └── game.service.js
│   ├── utils/
│   │   ├── roles.js
│   │   ├── roleAssigner.js
│   │   ├── roomCode.js
│   │   └── constants.js
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── GameContext.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .claude/
│   ├── settings.json
│   └── commands/
│       ├── new-component.md
│       ├── new-page.md
│       └── firebase-check.md
├── .env.local
├── .env.local.example
├── tailwind.config.js
├── vite.config.js
├── netlify.toml
└── package.json
```

---

## FIREBASE SETUP

### `src/services/firebase.js`:
```javascript
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey:            import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId:             import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db   = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
```

### Firestore Security Rules:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /rooms/{roomId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth != null &&
        (request.auth.uid == resource.data.hostId ||
         resource.data.status == 'lobby');
      allow delete: if request.auth != null &&
        request.auth.uid == resource.data.hostId;
    }
  }
}
```

---

## ENVIRONMENT VARIABLES

### `.env.local.example` (bu faylı yarat, boş dəyərlərlə):
```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

### `netlify.toml`:
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

## ROUTING

### `src/App.jsx` strukturu:
```
/              → LandingPage       (public)
/rules         → RulesPage         (public)
/home          → HomeDashboard     (protected)
/room/:roomId  → LobbyPage         (protected)
/room/:roomId/game       → GamePage       (protected)
/room/:roomId/moderator  → ModeratorPage  (protected, yalnız host)
```

**ProtectedRoute:** User yoxdursa → `/`-ə redirect et.
**ModeratorPage:** User host deyilsə → `/room/:roomId/game`-ə redirect et.

---

## OYUN ROLLARI

### `src/utils/roles.js` — TAM MƏZMUN:

```javascript
export const ROLES = {

  // ═══════════════════════════════
  // ŞƏHƏRLİLƏR — Yaxşı tərəf
  // ═══════════════════════════════

  VATANDAS: {
    id: 'VATANDAS',
    name: 'Vətəndaş',
    team: 'town',
    emoji: '👤',
    color: '#4CAF50',
    description: 'Şəhərin adi vətəndaşı. Xüsusi gücün yoxdur — amma sənin səsin və mühakimən var.',
    shortDesc: 'Şəhər tərəfi • Xüsusi güc yoxdur',
    ability: null,
    nightAction: false,
    nightActionDesc: null,
    rules: [
      'Xüsusi gecə gücün yoxdur.',
      'Gündüz müzakirəyə aktiv qatıl — passiv oturma.',
      'Davranışları müşahidə edərək mafiya üzvlərini tap.',
      'Səs verərkən diqqətli ol — səhv seçim şəhəri zəiflədir.',
      'Komissar və Həkim kimi güclü rolları qoru.',
    ],
    winCondition: 'Bütün mafiya üzvlərini oyundan çıxar.',
    tips: 'Sakit qalanları izlə — onlar ya çox ağıllıdır, ya da mafiya.',
    importantNote: null,
  },

  KOMISSAR: {
    id: 'KOMISSAR',
    name: 'Komissar',
    team: 'town',
    emoji: '🔍',
    color: '#2196F3',
    description: 'Şəhərin gizli dedektivi. Hər gecə bir nəfərin sirrini öyrənə bilərsən.',
    shortDesc: 'Şəhər tərəfi • Gecə sorgulama',
    ability: 'Hər gecə bir oyunçunun rolunu öyrənə bilərsən.',
    nightAction: true,
    nightActionDesc: 'Bir oyunçuya işarə et → Aparıcı sənə gizlicə "Mafia" ya "Günahsız" deyir.',
    rules: [
      'Hər gecə bir oyunçuya işarə et.',
      'Aparıcı sənə gizlicə cavab verir — başqaları görməməlidir.',
      'Don Mafianı yoxlasan — "Günahsız" görünür (immunitet var).',
      'Konsilyereni yoxlasan — "Mafia" olaraq görünür.',
      'Məlumatlarını gündüz açıqlaya bilərsən — amma bu sənə təhlükə yaradır.',
      'Mafia Komissarı hədəf almağa çalışır — rolunu gizlə.',
    ],
    winCondition: 'Bütün mafiya üzvlərini oyundan çıxar.',
    tips: 'Don Mafianı birinci gecə yoxlama — əvvəlcə adi mafiyaçıları tap.',
    importantNote: '⚠️ Don Mafia yoxlamandan keçir — "Mafia deyil" görünür!',
  },

  HEKIM: {
    id: 'HEKIM',
    name: 'Həkim',
    team: 'town',
    emoji: '💊',
    color: '#00BCD4',
    description: 'Şəhərin gizli qoruyucusu. Hər gecə bir həyat xilas edə bilərsən.',
    shortDesc: 'Şəhər tərəfi • Gecə xilas etmə',
    ability: 'Hər gecə bir oyunçunu ölümdən qoruyursan.',
    nightAction: true,
    nightActionDesc: 'Bir oyunçuya işarə et → Mafia həmin oyunçunu öldürsə — o yaşayır.',
    rules: [
      'Hər gecə bir oyunçuya işarə et (özünü də seçə bilərsən).',
      'Mafia həmin oyunçunu öldürərsə — o sağ qalır.',
      'Aparıcı yalnız xilasın baş verdiyini elan edir, kimi xilas etdiyini yox.',
      'Eyni oyunçunu ardıcıl gecələr xilas edə bilərsən.',
      'Mafiyaçını da xilas edə bilərsən — hədəfini düzgün seç.',
    ],
    winCondition: 'Bütün mafiya üzvlərini oyundan çıxar.',
    tips: 'Komissarı tapmağa çalış — onu qorumaq şəhər üçün kritikdir.',
    importantNote: null,
  },

  KAMIKAZE: {
    id: 'KAMIKAZE',
    name: 'Kamikaze',
    team: 'town',
    emoji: '💣',
    color: '#FF9800',
    description: 'Ölümündə intiqam alan qəhrəman. Mafia səni öldürəndə — sən də birini aparırsan.',
    shortDesc: 'Şəhər tərəfi • Ölüm anında intiqam',
    ability: 'Mafia tərəfindən öldürüldükdə özü ilə bir mafiyaçını aparır.',
    nightAction: false,
    nightActionDesc: null,
    rules: [
      'Gündüz adi vətəndaş kimi oynayırsan.',
      'Mafia gecə səni öldürərsə — sən bir mafiya üzvünü seçib onu da öldürürsən.',
      'Aparıcı həm sənin, həm seçdiyin mafiyaçının öldüyünü elan edir.',
      'Gündüz səslə çıxarılsanda bu güc işləMİR.',
      'Yalnız mafia öldürəndə aktiv olur.',
    ],
    winCondition: 'Bütün mafiya üzvlərini oyundan çıxar.',
    tips: 'Rolunu gizlə. Mafia kimin Kamikaze olduğunu bilsə — sənə toxunmaz.',
    importantNote: '⚠️ Yalnız mafia gecə öldürəndə aktiv olur. Gündüz səslə çıxarılsanda işləmir.',
  },

  MAYOR: {
    id: 'MAYOR',
    name: 'Mayor',
    team: 'town',
    emoji: '👑',
    color: '#FFC107',
    description: 'Şəhərin rəhbəri. Səsin iki nəfər qiymətinə bərabərdir.',
    shortDesc: 'Şəhər tərəfi • İkiqat səs hüququ',
    ability: 'Oylamada səsin 2 adi səsə bərabərdir.',
    nightAction: false,
    nightActionDesc: null,
    rules: [
      'Gündüz oylamada səsin 2 nəfər qiymətinə bərabərdir.',
      'Özünü Mayor kimi açıqlaya bilərsən — nüfuz qazanırsan amma hədəf olarsan.',
      'Gizli qalaraq kritik oylamalarda üstünlük qazana bilərsən.',
      'Mafia Mayor-u erkən öldürməyə çalışar.',
    ],
    winCondition: 'Bütün mafiya üzvlərini oyundan çıxar.',
    tips: 'Özünü gec aç. Bərabərlik halında 2 səsin oyun qazandırar.',
    importantNote: null,
  },

  AGENT: {
    id: 'AGENT',
    name: 'Agent',
    team: 'town',
    emoji: '🕵️',
    color: '#9C27B0',
    description: 'Ölülərin sirrini bilən kəşfiyyatçı. Hər ölüm sənə məlumat gətirir.',
    shortDesc: 'Şəhər tərəfi • Ölən oyunçunun rolunu görür',
    ability: 'Hər oyunçu öldüyündə Agent avtomatik onun rolunu öyrənir.',
    nightAction: false,
    nightActionDesc: null,
    rules: [
      'Hər hansı oyunçu öldüyündə — Agent avtomatik onun real rolunu öyrənir.',
      'Bu məlumat yalnız sənə gəlir — aparıcı gizlicə bildirir.',
      'Normal oyunda rol açıqlanmasa belə — sən bilirsən.',
      'Topladığın məlumatları gündüz düzgün istifadə et.',
      'Çox şey bildiyindən mafia sənə hücum edə bilər.',
    ],
    winCondition: 'Bütün mafiya üzvlərini oyundan çıxar.',
    tips: 'Məlumatlarını elə paylaş ki, Agent olduğun bəlli olmasın.',
    importantNote: null,
  },

  // ═══════════════════════════════
  // MAFİYA — Pis tərəf
  // ═══════════════════════════════

  MAFIA: {
    id: 'MAFIA',
    name: 'Mafia',
    team: 'mafia',
    emoji: '🔫',
    color: '#F44336',
    description: 'Şəhəri içindən yeyən gizli qüvvə. Gündüz günahsız, gecə öldürücü.',
    shortDesc: 'Mafia tərəfi • Gecə öldürmə',
    ability: 'Hər gecə digər mafia üzvlərinlə birlikdə bir şəhərlini öldürürsən.',
    nightAction: true,
    nightActionDesc: 'Mafia üzvləri ilə birlikdə bir hədəf seçirsiniz → Hamı eyni ada işarə etsə — həmin oyunçu öldürülür.',
    rules: [
      'Oyun başlandığında digər mafia üzvlərini tanıyırsan.',
      'Gündüz adi vətəndaş kimi davranmalısan — yalan danışmaq məcburidir.',
      'Hər gecə Don Mafia ilə birlikdə bir hədəf seçirsiniz.',
      'Hamı eyni oyunçuya işarə etməlidir — əks halda o gecə heç kim ölmür.',
      'Komissarı mümkün qədər tez tapmağa çalış.',
      'Gündüz başqalarını ittiham et — şübhəni öz üzərindən götür.',
    ],
    winCondition: 'Sağ qalan mafia sayı şəhərlilərə bərabər və ya çox olsun.',
    tips: 'Heç vaxt digər mafia üzvünü müdafiə etmə — bu sizi deşifre edir.',
    importantNote: null,
  },

  DON_MAFIA: {
    id: 'DON_MAFIA',
    name: 'Don Mafia',
    team: 'mafia',
    emoji: '🤵',
    color: '#B71C1C',
    description: 'Mafiya ailəsinin başçısı. Komissar yoxlamasından keçirsən.',
    shortDesc: 'Mafia tərəfi • Komissardan immunitet',
    ability: 'Komissar səni yoxlasa belə — "Günahsız" görünürsən.',
    nightAction: true,
    nightActionDesc: 'Mafia ilə birlikdə hədəf seçirsən. Komissar yoxlamasına qarşı immunitetlisin.',
    rules: [
      'Bütün mafia üzvlərini tanıyırsan.',
      'Gündüz müzakirələrdə yönləndir, gecə öldür.',
      'Komissar səni yoxlasa — "Günahsız" görünürsən (immunitet).',
      'Lakin Konsilyere sənin Don olduğunu bilir.',
      'Ən güclü mafia rolususan — ölsən mafia zəifləyir.',
    ],
    winCondition: 'Sağ qalan mafia sayı şəhərlilərə bərabər və ya çox olsun.',
    tips: 'Komissar varsa — onu mümkün qədər tez tapmağa çalış.',
    importantNote: '⚠️ Komissar yoxlamasından keçirsən — bu ən böyük gücdür!',
  },

  KONSILVERE: {
    id: 'KONSILVERE',
    name: 'Konsilyere',
    team: 'mafia',
    emoji: '🎩',
    color: '#E53935',
    description: "Don Mafianın müşaviri. Komissara bənzər amma mafia tərəfindən.",
    shortDesc: 'Mafia tərəfi • Gecə rol öyrənir',
    ability: 'Hər gecə bir oyunçunun real rolunu öyrənirsən.',
    nightAction: true,
    nightActionDesc: 'Bir oyunçuya işarə et → Aparıcı həmin oyunçunun real rolunu sənə gizlicə bildirir.',
    rules: [
      'Hər gecə bir oyunçuya işarə et.',
      'Aparıcı həmin oyunçunun real rolunu sənə bildirir.',
      'Don Mafia ilə gecə hərəkətlərini koordinasiya et.',
      'Komissarı tapsan — Don Mafia-ya elan et, həmin gecə onu öldürün.',
    ],
    winCondition: 'Sağ qalan mafia sayı şəhərlilərə bərabər və ya çox olsun.',
    tips: 'İlk gecə Komissarı axtarmağa başla.',
    importantNote: null,
  },

  // ═══════════════════════════════
  // NEYTRAL — Nə mafia nə şəhər
  // ═══════════════════════════════

  MANYAK: {
    id: 'MANYAK',
    name: 'Manyak',
    team: 'neutral',
    emoji: '🔪',
    color: '#607D8B',
    description: 'Tək oynayan, hər kəsdən şübhəli olan. Sən qazanmaq üçün tək qalmalısan.',
    shortDesc: 'Neytral • Gecə öldürür • Tək qazanır',
    ability: 'Hər gecə bir oyunçunu öldürürsən. Son 2 nəfərdən biri ol.',
    nightAction: true,
    nightActionDesc: 'Bir oyunçu seç → Həmin gecə həmin oyunçu öldürülür.',
    rules: [
      'Nə mafia nə şəhər tərəfindəsən — tamamilə tək oynayırsan.',
      'Hər gecə bir oyunçu seçirsən — o oyunçu öldürülür.',
      'Mafia da gecə öldürür — iki ölüm ola bilər.',
      'Qazanmaq üçün son sağ qalan 2 oyunçudan biri olmalısan.',
      'Gündüz şəhərli kimi davran — nə mafia ol nə çox günahsız.',
    ],
    winCondition: 'Son sağ qalan 2 oyunçudan biri ol.',
    tips: 'Əvvəl Komissarı, sonra mafiyanı öldür. Axırda tək qal.',
    importantNote: '⚠️ Manyak qazandığında nə şəhər nə mafia qazanır!',
  },

  JOKER: {
    id: 'JOKER',
    name: 'Joker',
    team: 'neutral',
    emoji: '🃏',
    color: '#795548',
    description: 'Öldürülmək istəyən sirli xarakter. Şəhər səni çıxararsa — sən qazanırsan.',
    shortDesc: 'Neytral • Gündüz səslə çıxarılmaq istəyir',
    ability: 'Şəhər tərəfindən səslə çıxarılsan — sən qazanırsan.',
    nightAction: false,
    nightActionDesc: null,
    rules: [
      'Xüsusi gecə gücün yoxdur.',
      'Gündüz müzakirədə elə davran ki şübhəli görünəsən.',
      'Şəhər sənə səs verərək çıxararsa — sən qazanırsan.',
      'Mafia tərəfindən gecə öldürülsən — qazana bilmirsən.',
      'Həddən artıq şübhəli davranma — mafia səni gecə öldürər.',
    ],
    winCondition: 'Gündüz oylamasında çoxluğun səsiylə oyundan çıxarıl.',
    tips: 'Şübhə yaratmaq incə sənətdir. "Mən mafiyayam" demə — ağıllıca oyna.',
    importantNote: '⚠️ Joker qazandığında oyun başa çatır — başqa heç kim qazanmır!',
  },
};

export const TEAMS = {
  town:    { name: 'Şəhər',  color: '#4CAF50', description: 'Bütün mafia üzvlərini tap və çıxar' },
  mafia:   { name: 'Mafia',  color: '#F44336', description: 'Şəhərlilərə bərabər sayda olun' },
  neutral: { name: 'Neytral', color: '#607D8B', description: 'Öz qazanma şərtini yerinə yetir' },
};

export const RECOMMENDED_CONFIGS = {
  6:  { mafia: 1, don_mafia: 0, konsilvere: 0, komissar: 1, hekim: 1, kamikaze: 0, mayor: 0, agent: 0, manyak: 0, joker: 0 },
  7:  { mafia: 1, don_mafia: 1, konsilvere: 0, komissar: 1, hekim: 1, kamikaze: 0, mayor: 0, agent: 0, manyak: 0, joker: 0 },
  8:  { mafia: 1, don_mafia: 1, konsilvere: 0, komissar: 1, hekim: 1, kamikaze: 1, mayor: 0, agent: 0, manyak: 0, joker: 0 },
  9:  { mafia: 1, don_mafia: 1, konsilvere: 0, komissar: 1, hekim: 1, kamikaze: 1, mayor: 1, agent: 0, manyak: 0, joker: 0 },
  10: { mafia: 2, don_mafia: 1, konsilvere: 1, komissar: 1, hekim: 1, kamikaze: 1, mayor: 0, agent: 0, manyak: 0, joker: 0 },
  12: { mafia: 2, don_mafia: 1, konsilvere: 1, komissar: 1, hekim: 1, kamikaze: 1, mayor: 1, agent: 1, manyak: 0, joker: 0 },
};
```

---

## FIRESTORE SXEMİ

```
rooms/{roomId}
├── roomId:    string          — 6 simvol unikal kod (məs: "MF3X9K")
├── hostId:    string          — Firebase UID
├── hostName:  string
├── hostPhoto: string          — URL
├── createdAt: Timestamp
├── status:    'lobby' | 'playing' | 'finished'
├── mode:      'live' | 'app'
│              live → Aparıcı canlı aparır
│              app  → Bütün fazalar app üzərindən
├── config:
│   ├── maxPlayers: number     — 6-15 arası
│   └── roles:
│       ├── mafia:      number
│       ├── don_mafia:  number (0 ya 1)
│       ├── konsilvere: number (0 ya 1)
│       ├── komissar:   number (0 ya 1)
│       ├── hekim:      number (0 ya 1)
│       ├── kamikaze:   number (0 ya 1)
│       ├── mayor:      number (0 ya 1)
│       ├── agent:      number (0 ya 1)
│       ├── manyak:     number (0 ya 1)
│       └── joker:      number (0 ya 1)
├── players: Array
│   └── {
│       ├── uid:              string
│       ├── name:             string
│       ├── photoURL:         string
│       ├── role:             string | null
│       ├── isAlive:          boolean
│       ├── cardOpened:       boolean
│       ├── joinedAt:         Timestamp
│       ├── eliminatedRound:  number | null
│       └── eliminatedBy:     'mafia' | 'vote' | null
│       }
├── phase:  'night' | 'day' | null
├── round:  number
└── log: Array
    └── {
        ├── round:     number
        ├── phase:     string
        ├── event:     string
        └── timestamp: Timestamp
        }
```

---

## KOMPONENTLƏR

### `RoleCard.jsx` — 3 vizual vəziyyət:

**1. BAĞLI:**
- Arxa üz — tünd, bəzəkli
- "Kartını aç" düyməsi
- Pulse animasiyası

**2. AÇILMA (Framer Motion):**
- 3D flip animasiyası — Y oxu ətrafında 180 dərəcə
- Müddət: 0.8 saniyə
- `rotateY: [0, 90, 0]` + `scale: [1, 1.05, 1]`

**3. AÇIQ:**
- Komandanın rəngində gradient background
- Böyük emoji (mərkəzdə)
- Rol adı (Cinzel şrift)
- Team badge (Şəhər / Mafia / Neytral)
- Gecə gücü indikatoru (varsa)
- Expandable "Oyun Qaydaları" bölməsi (chevron ilə açılır)
  - Bütün qaydalar (bullet list)
  - Qazanma şərti
  - Pro tip
  - importantNote (varsa — sarı rənglə)

**4. ÖLMÜŞ:**
- Qırmızı diagonal overlay
- "Oyundan çıxdın" yazısı
- Blur efekti — `filter: blur(2px)`
- Pointer events: none

---

### `RoomConfig.jsx` — Konfiqurasiya paneli:

- Hər rol üçün `+` / `-` düymələri ilə counter
- Real-time validasiya:
  - Toplam kart sayı = oyunçu sayı olmalıdır
  - Minimum 1 mafia (Don ya adi) olmalıdır
- Uyuşmazlıq varsa — sarı xəbərdarlıq
- "Tövsiyə olunan konfig" düyməsi → RECOMMENDED_CONFIGS-dən auto-fill
- Yalnız host görür

---

### `Timer.jsx`:

- Circular SVG progress bar
- Son 10 saniyədə: `text-red-500` + `animate-pulse`
- Format: `MM:SS`
- Pause / Resume (yalnız host üçün)
- `onComplete` callback

---

### `ShareLink.jsx`:

```
Otaq linki: https://[domain]/room/[roomId]
[Kopyala düyməsi] [WhatsApp-da Paylaş düyməsi]

WhatsApp URL:
https://wa.me/?text=Mafia oyununa qoşul! 🎭%0A[link]
```

---

### `PhaseIndicator.jsx`:

- Gecə: tünd mavi/qara, `🌙` ikonu, ulduz particle-lar
- Gündüz: isti sarı/narıncı, `☀️` ikonu
- Keçid animasiyası: fade + scale

---

## SƏHİFƏLƏR

### `LandingPage.jsx` — `/`
- Full-screen, noir arxa fon (şəhər silueti)
- **"MAFİA"** — Cinzel şrift, böyük, dramatik
- Tagline: *"Dostların arasında gizlənmiş düşmən var..."*
- Google Login düyməsi (Google ikonu ilə)
- "Qaydaları oxu" linki
- User artıq login-dirsə → `/home` redirect

---

### `HomeDashboard.jsx` — `/home`
- Header: user avatar + ad + logout düyməsi
- **"Otaq Yarat"** kartı → `createRoom()` → `/room/:id`
- **"Otağa Qoşul"** kartı → 6 simvol input → `joinRoom()` → `/room/:id`
- "Qaydaları oxu" linki

---

### `LobbyPage.jsx` — `/room/:id`
- Real-time `onSnapshot` listener

**HOST görür:**
- ShareLink komponenti
- RoomConfig komponenti
- Oyunçu siyahısı (PlayerSlot)
- Oyun modu seçimi: `live` / `app` (radio button)
- "Oyunu Başlat" düyməsi
  - Disabled: kart sayı ≠ oyunçu sayı
  - Disabled: oyunçu sayı < 2

**QONAQ görür:**
- "Gözləyirsən..." animasiyası (3 nöqtə)
- Qoşulmuş oyunçuların siyahısı

**Oyun başlayanda:** hər kəs avtomatik `/room/:id/game`-ə redirect

---

### `GamePage.jsx` — `/room/:id/game`
- Yuxarı: PhaseIndicator + raund sayı
- Mərkəz: RoleCard (yalnız həmin user-in kartı)
- Aşağı: PlayerList (sağ qalanlar + ölmüşlər)
- Host üçün: "Aparıcı Panelinə Keç" düyməsi

---

### `ModeratorPage.jsx` — `/room/:id/moderator`
- **Yalnız host daxil ola bilər** — digərlərini `/game`-ə redirect et

**Faza idarəsi** (`mode: 'app'` olduqda):
- "Gecəni Başlat" / "Gündüzü Başlat" düyməsi
- Timer komponenti

**Oyunçu idarəsi:**
- Bütün oyunçular: ad + rol + status
- Hər birinin yanında "Öldür" düyməsi
- Klikdə confirmation modal: "Əminsiniz? Bu oyunçu oyundan çıxacaq."
- Təsdiq edilsə → `eliminatePlayer()` → oyunçunun kartı disabled olur

**Oyun loqu:** bütün hadisələr

**"Oyunu Bitir"** → nəticə ekranı: kim nə rolda idi — hamıya göstərilir

---

### `RulesPage.jsx` — `/rules`
1. Oyun haqqında (giriş)
2. Necə oynanır (Gecə/Gündüz addımlar)
3. Bütün 10 rolun interaktiv kartları (ROLES-dən render)
4. Qazanma şərtləri (3 komanda)
5. Tövsiyə olunan konfigurasiyalar cədvəli

---

## SERVİS FUNKSİYALARI

### `src/utils/roomCode.js`:
```javascript
// Oxunması çətin simvollar çıxarılıb (0, O, I, 1)
export function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

// Unikal kod — collision check ilə
export async function generateUniqueCode(db) {
  const { doc, getDoc } = await import('firebase/firestore');
  let code = generateRoomCode();
  const snap = await getDoc(doc(db, 'rooms', code));
  if (snap.exists()) return generateUniqueCode(db);
  return code;
}
```

### `src/utils/roleAssigner.js`:
```javascript
// Fisher-Yates shuffle alqoritmi
export function assignRoles(players, config) {
  const roleList = [];

  // Config-dən rol siyahısı yarat
  Object.entries(config.roles).forEach(([roleId, count]) => {
    for (let i = 0; i < count; i++) {
      roleList.push(roleId.toUpperCase());
    }
  });

  // Qalan oyunçulara VATANDAS əlavə et
  while (roleList.length < players.length) {
    roleList.push('VATANDAS');
  }

  // Fisher-Yates shuffle
  for (let i = roleList.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [roleList[i], roleList[j]] = [roleList[j], roleList[i]];
  }

  return players.map((player, index) => ({
    ...player,
    role: roleList[index],
  }));
}
```

### `src/services/room.service.js` əsas funksiyalar:
```
createRoom(user)     → otaq yarat, hosta ilk oyunçu kimi əlavə et
joinRoom(roomId, user) → mövcud otağa qoşul (artıq varsa skip)
leaveRoom(roomId, uid) → oyunçunu siyahıdan çıxar
updateConfig(roomId, config) → konfiqurasiyani yenilə
```

### `src/services/game.service.js` əsas funksiyalar:
```
startGame(roomId, players, config)
  → assignRoles() çağır
  → Firestore-da players-i yenilə
  → status: 'playing', phase: 'night', round: 1

eliminatePlayer(roomId, playerUid, room, eliminatedBy)
  → players array-da isAlive: false et
  → log-a hadisə əlavə et

changePhase(roomId, currentPhase, currentRound)
  → night → day (eyni round)
  → day → night (round++)

endGame(roomId)
  → status: 'finished'
  → Bütün oyunçuların rolları açılır
```

---

## DİZAYN SİSTEMİ

### `tailwind.config.js`:
```javascript
module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        noir: {
          950: '#030304',
          900: '#0A0A0F',   // App arxa fonu
          800: '#12121A',   // Kart fonu
          700: '#1A1A26',   // Panel fonu
          600: '#222233',   // Border
          500: '#2E2E44',   // Hover
          400: '#3D3D5C',   // Disabled
        },
        crimson: {
          500: '#DC143C',
          600: '#B01030',
          700: '#8B0020',
        },
        gold: {
          400: '#FFD700',
          500: '#FFC200',
        },
        team: {
          town:    '#4CAF50',
          mafia:   '#F44336',
          neutral: '#607D8B',
        },
      },
      fontFamily: {
        display: ['Cinzel', 'Georgia', 'serif'],
        body:    ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'noir':      '0 4px 32px rgba(0,0,0,0.8)',
        'glow-red':  '0 0 20px rgba(220,20,60,0.4)',
        'glow-blue': '0 0 20px rgba(33,150,243,0.4)',
        'glow-gold': '0 0 20px rgba(255,215,0,0.3)',
      },
      animation: {
        'flicker':    'flicker 3s infinite',
        'float':      'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s infinite',
      },
    },
  },
  plugins: [],
};
```

### `src/index.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=Inter:wght@300;400;500;600&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    background-color: #0A0A0F;
    color: #E8E8F0;
    font-family: 'Inter', system-ui, sans-serif;
    min-height: 100vh;
  }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: #0A0A0F; }
  ::-webkit-scrollbar-thumb { background: #3D3D5C; border-radius: 2px; }
}

@layer components {
  .card-noir {
    @apply bg-noir-800 border border-noir-600 rounded-2xl shadow-noir;
  }
  .btn-primary {
    @apply bg-crimson-500 hover:bg-crimson-600 text-white font-semibold
           px-6 py-3 rounded-xl transition-all duration-200
           shadow-glow-red hover:shadow-none active:scale-95;
  }
  .btn-ghost {
    @apply border border-noir-500 hover:border-noir-400 text-gray-300
           hover:text-white px-6 py-3 rounded-xl transition-all duration-200;
  }
}

@layer utilities {
  @keyframes flicker {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.85; }
    75% { opacity: 0.92; }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50%       { transform: translateY(-8px); }
  }
  .animate-flicker { animation: flicker 3s infinite; }
  .animate-float   { animation: float 6s ease-in-out infinite; }
}
```

### Vizual Prinsiplər:
- Fon: `#0A0A0F` — demək olar ki qara
- Kartlar: `#12121A`
- Borderlər: 1px, `#2E2E44`
- Əsas mətn: `#E8E8F0`
- İkincil mətn: `#8888AA`
- Vurğu: `#DC143C` (crimson)
- Mobile-first: `max-w-md mx-auto`, `px-4`
- Minimum tap target: `44x44px`

---

## MƏRHƏLƏ PLANI

Claude Code bu ardıcıllığa riayət etməlidir:

```
MƏRHƏLƏ 1 — Qurulum
  □ npm create vite@latest mafia-game -- --template react
  □ cd mafia-game && npm install
  □ Bütün dependency-ləri install et
  □ tailwind.config.js yarat
  □ src/index.css yarat
  □ .claude/settings.json yarat
  □ .claude/commands/ fayllarını yarat
  □ netlify.toml yarat
  □ .env.local.example yarat

MƏRHƏLƏ 2 — Firebase + Auth
  □ src/services/firebase.js
  □ src/services/auth.service.js
  □ src/context/AuthContext.jsx
  □ src/hooks/useAuth.js

MƏRHƏLƏ 3 — Utils + Data
  □ src/utils/roles.js (bütün 10 rol — yuxarıdakı tam məzmunla)
  □ src/utils/roleAssigner.js
  □ src/utils/roomCode.js
  □ src/utils/constants.js

MƏRHƏLƏ 4 — Servisler
  □ src/services/room.service.js
  □ src/services/game.service.js

MƏRHƏLƏ 5 — Hooks
  □ src/hooks/useRoom.js
  □ src/hooks/useGame.js
  □ src/hooks/useTimer.js

MƏRHƏLƏ 6 — UI Komponentlər
  □ Button.jsx
  □ Card.jsx
  □ Badge.jsx
  □ Modal.jsx
  □ Timer.jsx
  □ Avatar.jsx
  □ LoadingSpinner.jsx

MƏRHƏLƏ 7 — Oyun Komponentlər
  □ RoleCard.jsx (3 vəziyyət + ölmüş)
  □ PlayerList.jsx
  □ PhaseIndicator.jsx
  □ GameLog.jsx

MƏRHƏLƏ 8 — Lobby Komponentlər
  □ RoomConfig.jsx
  □ PlayerSlot.jsx
  □ ShareLink.jsx

MƏRHƏLƏ 9 — Layout
  □ Navbar.jsx
  □ PageWrapper.jsx

MƏRHƏLƏ 10 — Səhifələr
  □ LandingPage.jsx
  □ HomeDashboard.jsx
  □ LobbyPage.jsx
  □ GamePage.jsx
  □ ModeratorPage.jsx
  □ RulesPage.jsx

MƏRHƏLƏ 11 — App.jsx + Final
  □ App.jsx (bütün route-lar + ProtectedRoute)
  □ main.jsx
  □ npm run dev — xətasız işləməlidir
```

---

## XÜSUSİ QAYDALAR

### ⚠️ Kritik Texniki Qaydalar:

**Real-time Listener — mütləq cleanup:**
```javascript
useEffect(() => {
  const unsub = onSnapshot(doc(db, 'rooms', roomId), snap => {
    setRoom(snap.data());
  });
  return () => unsub();
}, [roomId]);
```

**Rol Gizliliyi:**
Firestore-da bütün rollar var. Hər oyunçu yalnız öz rolunu görür — bu client-side filtering ilə edilir. Kifayətdir çünki hər kəs yalnız öz telefonunda görür.

**Host-un İki Rolu:**
Host həm oyunçu (GamePage) həm aparıcıdır (ModeratorPage). Hər ikisi eyni vaxtda açıq ola bilər.

**Otaq Kodu Unikallığı:**
`generateUniqueCode()` — eyni kodlu otaq varsa rekursiv yeni kod generate et.

**Mobile First:**
Bütün komponentlər `max-w-md mx-auto px-4` ilə mobil üçün. Oyun telefonlarda oynanır.

**Error Handling:**
```javascript
try {
  await someFirebaseOperation();
  toast.success('Uğurlu!');
} catch (error) {
  toast.error('Xəta baş verdi: ' + error.message);
}
```

**Heç vaxt etmə:**
- `console.log` — toast istifadə et
- Firebase config-i koda yaz — `.env`-dən al
- Class component yaz — functional + hooks
- Ayrı CSS fayl yarat — Tailwind
- `firebase deploy` — Netlify avtomatik deploy edir

---

## .claude/settings.json

```json
{
  "permissions": {
    "allow": [
      "Bash(npm run dev)",
      "Bash(npm run build)",
      "Bash(npm install *)",
      "Bash(npm create *)",
      "Bash(git status)",
      "Bash(git add *)",
      "Bash(git commit *)",
      "Bash(mkdir *)",
      "Bash(touch *)"
    ],
    "deny": [
      "Bash(rm -rf *)",
      "Bash(firebase deploy)",
      "Bash(sudo *)"
    ]
  }
}
```

---

## .claude/commands/new-component.md

```markdown
Yeni React komponenti yarat: $ARGUMENTS

Qaydalar:
- UI → src/components/ui/
- Oyun → src/components/game/
- Lobby → src/components/lobby/
- Layout → src/components/layout/

- Tailwind CSS — ayrı CSS faylı yoxdur
- Noir dizayn: bg-noir-800, border-noir-600, text-gray-100
- Framer Motion giriş animasiyası
- export default
- Loading + error state (lazımsa)
```

---

## .claude/commands/new-page.md

```markdown
Yeni səhifə yarat: $ARGUMENTS

Qaydalar:
- Fayl: src/pages/[Ad]Page.jsx
- Əvvəl auth yoxla: useAuth() → login deyilsə → navigate('/')
- Firestore lazımdırsa: useRoom() + onSnapshot + cleanup
- Loading: LoadingSpinner komponenti
- Layout: min-h-screen bg-noir-900, max-w-md mx-auto px-4 py-6
- App.jsx-ə route əlavə et
```

---

## .claude/commands/firebase-check.md

```markdown
Firebase bağlantısını yoxla:

1. .env.local-da bütün 6 dəyişən varmı?
2. src/services/firebase.js düzgün export edir?
3. Firestore rooms kolleksiyası mövcuddur?
4. Google Auth aktifdir? (Firebase Console → Authentication)
5. localhost authorized domains-dədir?

Problemi tap və həll yolunu izah et.
```

---

*CLAUDE.md — Versiya 1.0*
*Mafia Game App — Emin Azəroğlu*