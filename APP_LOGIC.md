# 🎭 MAFIA APP — YOL XƏRİTƏSİ (APP_LOGIC.md)

> **VAJİBDİR (Claude üçün)**: Bu fayl app-in hal-hazırki məntiqinin **canlı yaddaşıdır**.
> Hər kod dəyişikliyindən sonra **bu faylı yenilə**. CLAUDE.md spesifikasiyadır (necə olmalıdır), bu fayl **necə işləyir** (real vəziyyət).
> Hər task-a başlamamışdan **əvvəl** oxu, bitirdikdən **sonra** yenilə.

---

## 0. YENİLƏMƏ QAYDASI

Hər zaman bu strukturu saxla:
- **WHAT (nə işləyir)** — komponent/funksiya nə edir
- **WHY (niyə belədir)** — design qərarı və ya həll edilmiş problem
- **WHERE (harada)** — fayl yolu və lazım gəldikdə sətir nömrəsi

Dəyişikliklər zamanı:
1. Yeni davranış əlavə edirsənsə — **yeni bənd** yaz
2. Mövcud davranışı dəyişirsənsə — **köhnə təsviri sil və yenilə**
3. Bug fix-dirsə — **"Həll edilmiş problemlər"** bölməsində qeyd et

---

## 1. APP-İN MƏQSƏDİ

Mafia party game üçün **köməkçi alət**. Oyun özü deyil — fiziki/online dostlarla oynayanda kağız-qələm əvəzinə hər kəs telefonunda rolunu görür.

**Əsas prinsip**: App qərar verən robot deyil. Host (otağı yaradan) bütün kritik addımları özü atır — fazaları başladır, oyunçuları çıxarır, oyunu bitirir.

---

## 2. TEXNOLOGIYA STACK

- React 18 + Vite, Tailwind CSS v3
- React Router DOM v6
- Firebase v10 (Firestore + Auth)
- Framer Motion, react-hot-toast, lucide-react
- localStorage (yalnız otaq history)

---

## 3. AUTHENTICATION

### Üsullar
1. **Google** — `signInWithPopup(auth, googleProvider)`. `displayName` və `photoURL` Google-dən gəlir.
2. **Username/Şifrə** — Firebase email-only-dur, biz fake email istifadə edirik: `username@mafia.game`.
   - Qeydiyyat: `createUserWithEmailAndPassword` + `updateProfile({displayName})`
   - Login: `signInWithEmailAndPassword`
   - Mövcudluq yoxlama: `fetchSignInMethodsForEmail`
   - `extractUsername(user)` — `@mafia.game` hissəni kəsib username qaytarır

### ⚠️ DisplayName timing problemi (HƏLL EDİLİB)
**Problem**: `createUserWithEmailAndPassword` dərhal `onAuthStateChanged`-i `displayName: null` ilə tetikləyir. `updateProfile` sonra çağırılır amma `onAuthStateChanged` təkrar fire olunmur.

**3 səviyyəli müdafiə**:
1. `AuthContext.refreshUser()` — `auth.currentUser.reload()` + `setUser({...auth.currentUser})`
2. `RegisterForm` — `registerWithUsername`-dan sonra `await refreshUser()`
3. `LobbyPage` auto-join — `if (!user.displayName) return` ilə gözləyir, sonra effect re-run olur
4. `room.service.js` `joinRoom`/`createRoom` — son müdafiə: `displayName` null gələrsə `auth.currentUser.reload()` ilə alır

**Faylar**: `src/context/AuthContext.jsx`, `src/services/auth.service.js`, `src/pages/LandingPage.jsx`, `src/pages/LobbyPage.jsx`, `src/services/room.service.js`

---

## 4. ROUTING

| Route | Səhifə | Qoruma |
|---|---|---|
| `/` | LandingPage (Login + Qeydiyyat tabları) | Public — login-dirsə `/home`-a |
| `/rules` | RulesPage | Public |
| `/home` | HomeDashboard | ProtectedRoute |
| `/room/:roomId` | LobbyPage | ProtectedRoute |
| `/room/:roomId/game` | GamePage | ProtectedRoute |
| `/room/:roomId/moderator` | ModeratorPage | ProtectedRoute + yalnız host |

**ProtectedRoute** (`src/App.jsx`): login deyilsə `/`-ə redirect, `state={{ from: location.pathname }}` ötürür ki, login-dən sonra geri qayıtsın.

---

## 5. ƏSAS AXINLAR

### A) Otaq yaratma (HomeDashboard)
1. "Yeni Oyun Başlat" → `createRoom(user)`
2. `generateUniqueCode(db)` — 6 simvollı unikal kod (collision check ilə rekursiv)
3. Firestore-a `rooms/{roomId}` yazılır:
   - `players: []` (host **siyahıda DEYİL**)
   - `hostId/hostName/hostPhoto` ayrıca field-lər
   - `status: 'lobby', moderatorUid: null, pin: null`
   - default config (8 nəfər, 1 mafia, 1 don, 1 komissar, 1 həkim)
4. localStorage-a history yazılır
5. `/room/{roomId}`-ə yönləndirir

### B) Otağa qoşulma
**3 yol**:
- 6 simvollı kod (HomeDashboard-da input)
- Birbaşa link (`/room/ABCDEF`) → LobbyPage auto-join
- History-dən "Davam et"

### C) LobbyPage giriş məntiqi (`src/pages/LobbyPage.jsx`)
```
1. status === 'playing' → /game-ə yönləndir
2. user member-dirsə VƏ YA host-dırsa → history-ə yaz, lobby göstər
3. user member deyil VƏ PIN var → PinEntry ekranı
4. user member deyil VƏ PIN yox VƏ user.displayName var → AUTO-JOIN
   (autoJoinedRef ilə bir dəfə qoruyucu)
5. PinEntry-də PIN düzgündürsə → joinRoom çağırılır
```

### D) Otaq history (localStorage)
- Key: `mafia_rooms_${uid}`
- Maks 10 otaq, ən son birinci
- `lobby` və `playing` status-ları göstərilir, `finished` avtomatik silinir
- Hər history klik → status-a görə düzgün route-a (`/room/...` / `/game` / `/moderator`)

---

## 6. LOBBY (`src/pages/LobbyPage.jsx`)

### Host görür:
- ShareLink (link kopyalama, WhatsApp paylaşma)
- Oyunçular siyahısı:
  - 1-ci yer: özü 👑 **Aparıcı** badge-i ilə (oyunçu deyil!)
  - Sonra qoşulan oyunçular, hər birinin yanında ❌ silmə düyməsi
- **PinManager** — 4 rəqəmli otaq şifrəsi (avtomatik yarat / əl ilə)
- **Oyun Modu** seçimi: `live` / `app`
- **RoomConfig** — rol konfiqurasiyası (+/- düymələri, info modal, "Tövsiyə olunan")
- "Oyunu Başlat" düyməsi

### Qonaq görür:
- Oyunçular siyahısı
- 3 nöqtə pulsing animasiya: "Host oyunu başlatmasını gözləyirsən..."

### ⚠️ RoomConfig persistence (HƏLL EDİLİB)
**Problem**: Mode/PIN dəyişəndə Firestore snapshot gəlir → useEffect local config-i sıfırlayırdı.

**Həll**: `isLocallyModifiedRef` flag — `+/-`/recommended dəyişəndə true, "Yadda Saxla" basanda false. True-dursa snapshot local state-ə toxunmur.

**Fayl**: `src/components/lobby/RoomConfig.jsx`

---

## 7. ROL SİSTEMİ

`src/utils/roles.js` — 10 xüsusi rol + Vətəndaş:

| Komanda | Rollar | Gecə hərəkəti |
|---|---|---|
| **Şəhər** | Vətəndaş, Komissar, Həkim, Kamikaze, Mayor, Agent | Yalnız Komissar (yoxlama), Həkim (xilas) |
| **Mafia** | Mafia, Don Mafia (Komissar immuniteti), Konsilyere | Hamı (öldürmə + yoxlama) |
| **Neytral** | Manyak, Joker | Yalnız Manyak (öldürmə) |

`RECOMMENDED_CONFIGS` — 6, 7, 8, 9, 10, 12 nəfər üçün hazır config.

**Rol yığma alqoritmi** (`src/utils/roleAssigner.js`):
1. Config-dən rol siyahısı
2. Qalan slotlar `VATANDAS`-la doldurulur
3. Fisher-Yates shuffle
4. `players[i].role = roleList[i]`

---

## 8. OYUN BAŞLAYANDA

`startGame(roomId, players, config)` (`src/services/game.service.js`):
- `assignRoles()` ilə random rol bölgüsü
- `status: 'playing'`
- **`phase: null, round: 0`** ← **VAJİBDİR**: avtomatik gecə YOX. Host explicit başladır.
- Log: `'Oyun başladı. Rollar paylandı.'`

**Avtomatik yönləndirmə** (Firestore snapshot tetikləyir):
- Adi oyunçu → `/game`
- Host → `/moderator`

### Niyə `phase: null, round: 0`?
- Oyunçular kartlarını açıb baxa bilməlidirlər
- Host hazır olduqda explicit "Gecəni Başlat" basır
- Canlı rejimdə host fiziki idarə edir → faza heç vaxt set olunmur, indicator görsənmir

---

## 9. OYUN AXINI — OYUNÇU GÖRÜNÜŞÜ (`/game`)

### Komponent struktur:
```
Yuxarı:    PhaseIndicator (yalnız mode='app' VƏ phase set edilibsə)
Mərkəz:    RoleCard (3 vəziyyət: bağlı/açılma/açıq + ölü)
Aşağı:     PlayerList (rolsuz, sağ qalan + ölü)
```

### RoleCard vəziyyətləri:
1. **Bağlı**: pulse animasiya, "Kartını aç" düyməsi
2. **Açılma**: 3D Y-axis flip (0.8s)
3. **Açıq**: komandanın rəngi, emoji, ad, badge, expandable qaydalar
4. **Ölü**: blur + qırmızı diagonal overlay, "Oyundan çıxdın"

### Avtomatik redirect-lər:
- `isHost` → `/moderator`
- `status === 'finished'` → nəticə ekranı (bütün rollar açıq)
- `moderatorUid === user.uid` (təyin edilmiş aparıcı) → ModeratorView

---

## 10. HOST PANELİ (`/moderator`)

`src/pages/ModeratorPage.jsx`

### Komponent struktur:
```
Yuxarı:           "Aparıcı Paneli" başlığı
Faza idarəsi:     yalnız mode='app':
                    - phase=null → "🌙 Gecəni Başlat" (primary)
                    - phase set → PhaseIndicator + toggle düymə
                  mode='live' → HEÇ NƏ GÖRSƏNMİR
Sağ Qalanlar:     Bütün sağ oyunçular (rolsuz!), yanında 🗡 öldür düyməsi
Çıxarılanlar:     Hər ölü oyunçunun yanında 👤⚙️ "Aparıcı təyin et" düyməsi
GameLog:          Bütün hadisələr
🏆 Oyunu Bitir:   Modal təsdiq → endGame
```

### Faza dəyişdirmə (`changePhase`)
- `null/day → night`, `round + 1`
- `night → day`, eyni round
- Yalnız `mode='app'` rejimdə host idarə edir

### Oyunçu çıxarma (`eliminatePlayer`)
- Modal təsdiq
- Firestore-da `isAlive: false`, `eliminatedRound`, `eliminatedBy: 'vote' | 'mafia'`
- Log-a yazılır
- Real-time hamının ekranında dəyişir

### Designated Moderator (təyin edilmiş aparıcı)
- Host hər ölü oyunçunu **aparıcı təyin edə** bilər
- `moderatorUid` field-i həmin oyunçuya göndərilir
- Həmin oyunçunun cihazında `/game`-də artıq **ModeratorView** açılır:
  - 👑 "Aparıcı Görünüşü", "Bütün rollar sənin üçün açıqdır"
  - Bütün oyunçuların rolları açıq
  - Read-only — eliminate düymələri yoxdur, host idarə edir
- Host yenidən eyni düyməni basanda aparıcılıq ləğv olunur (toggle)

### Oyun bitirmə (`endGame`)
- Modal təsdiq
- `status: 'finished'`, bütün `cardOpened: true`
- Hamı eyni nəticə ekranını görür: bütün rollar açıq + GameLog
- Otaq history-dən avtomatik silinir (`finished` üçün)

---

## 11. OYUN MODLARI ARASINDA FƏRQ

### `mode: 'live'` (Canlı Aparıcı)
- Host fiziki olaraq otaqdadır
- Faza dəyişdirmə düyməsi YOX
- PhaseIndicator HEÇ YERDƏ GÖRSƏNMİR (GamePage, ModeratorPage, ModeratorView)
- App yalnız: rol göstərmə + öldürmə + log + designated moderator üçün
- `phase` daimi null, `round` daimi 0

### `mode: 'app'` (App İdarəsi)
- Online oyunlar üçün
- Host moderator panelində explicit faza idarə edir
- PhaseIndicator hər kəsin ekranında görsənir (real-time sync)
- "Gecəni Başlat" → "Gündüzü Başlat" → "Növbəti Gecə" toggle

---

## 12. REAL-TIME SİNXRONLAŞDIRMA

`src/hooks/useRoom.js` — `onSnapshot(doc(db, 'rooms', roomId))`:
- Bütün cihazlar eyni Firestore document-ə qoşuludur
- Hər dəyişiklik avtomatik bütün cihazlarda yenilənir
- Cleanup `useEffect` return-də

`src/hooks/useGame.js` — useRoom-u wrap edir, `currentPlayer`, `isHost`, `alive/dead` qaytarır

---

## 13. FIRESTORE SXEMİ

```
rooms/{roomId}
├── roomId, hostId, hostName, hostPhoto, createdAt
├── status: 'lobby' | 'playing' | 'finished'
├── mode: 'live' | 'app'
├── pin: string(4) | null
├── moderatorUid: string | null      ← təyin edilmiş aparıcı
├── config: { maxPlayers, roles: {mafia, don_mafia, ...} }
├── players: [{
│     uid, name, photoURL,
│     role, isAlive, cardOpened,
│     joinedAt,
│     eliminatedRound, eliminatedBy   // 'mafia' | 'vote' | null
│   }]
├── phase: 'night' | 'day' | null     ← null = host hələ başlatmayıb
├── round: number                      ← 0 = hələ ilk gecə yoxdur
└── log: [{round, phase, event, timestamp}]
```

---

## 14. HƏLL EDİLMİŞ KRİTİK PROBLEMLƏR

| Problem | Həll | Fayl |
|---|---|---|
| Qeydiyyatdan dərhal sonra `displayName: null` | 3 səviyyəli müdafiə (refreshUser, displayName check, joinRoom reload) | AuthContext, LobbyPage, room.service |
| Mode dəyişəndə RoomConfig sıfırlanırdı | `isLocallyModifiedRef` flag | RoomConfig.jsx |
| Modal backdrop tam ekranı tutmurdu | `createPortal(…, document.body)` | Modal.jsx |
| Modal açıq olanda body scroll olurdu | `document.body.style.overflow = 'hidden'` | Modal.jsx |
| Auto-join double | `autoJoinedRef` qoruyucu | LobbyPage.jsx |
| History-də finished otaqlar | Avtomatik silmə | HomeDashboard.jsx |
| Avtomatik faza set olunurdu (oyun başlayanda dərhal "gecə" idi) | `phase: null, round: 0` startGame-də. Host explicit başladır | game.service.js |
| Canlı rejimdə PhaseIndicator faydasız görünürdü | mode='live' rejimdə hər yerdə gizlədilir | GamePage, ModeratorPage |
| PinManager-də "Qur" düyməsi mobile-da input ilə yan-yana sıxılırdı | `flex-col sm:flex-row` + button `w-full sm:w-auto` ilə responsive layout | LobbyPage.jsx (PinManager) |

---

## 15. SƏHİFƏ-XÜSUSİ DAVRANIŞLAR

### LandingPage (`/`)
- Login/Qeydiyyat tab-ları (AnimatePresence ilə keçid)
- Google + username/password
- Qeydiyyat validasiyası: ad zəruri, username 3+ simvol `[a-zA-Z0-9_]`, şifrə 6+, şifrə təkrarı
- Login-dirsə: `state.from || '/home'`-a yönləndirir

### HomeDashboard (`/home`)
- Profil header (avatar, ad — düzəltmək olur, email)
- RoomHistorySection (lobby/playing otaqlar)
- "Otaq Yarat" / "Otağa Qoşul" kartları
- "Oyun Qaydaları" link

### LobbyPage (`/room/:id`)
- Yuxarıda baxılıb (bölmə 6)
- PinEntry — 4 ayrıca digit input, auto-focus növbətiyə, error animasiyası

### GamePage (`/room/:id/game`)
- Yuxarıda baxılıb (bölmə 9)
- ModeratorView — designated moderator üçün read-only bütün rollar görünüşü

### ModeratorPage (`/room/:id/moderator`)
- Yuxarıda baxılıb (bölmə 10)
- Yalnız host daxil ola bilər (`useEffect`-də digərlər `/game`-ə redirect)
- `status: 'finished'` olduqda nəticə ekranı

---

## 16. KOMPONENT SİYAHISI

### UI (`src/components/ui/`)
- Button, Card, Badge, Modal (createPortal!), Timer, Avatar, LoadingSpinner

### Game (`src/components/game/`)
- RoleCard (4 vəziyyət)
- PlayerList
- PhaseIndicator (gecə/gündüz vizualı)
- GameLog

### Lobby (`src/components/lobby/`)
- RoomConfig (rol konfiqurasiyası, info modal)
- PlayerSlot (oyunçu sırası, isHost varsa silmə düyməsi)
- ShareLink (kopyala + WhatsApp)

### Layout (`src/components/layout/`)
- Navbar, PageWrapper

---

## 17. SERVICE FUNKSIYALARI

### `auth.service.js`
- `loginWithGoogle`, `registerWithUsername`, `loginWithUsername`
- `isUsernameTaken`, `extractUsername`
- `logout`, `updateDisplayName`

### `room.service.js`
- `createRoom`, `joinRoom`, `leaveRoom`
- `updateConfig`, `updateMode`, `setRoomPin`, `setModerator`

### `game.service.js`
- `startGame` (rolları paylayır, `phase: null` qoyur)
- `eliminatePlayer`, `changePhase`
- `endGame`, `openCard`

---

## 18. UTILS

- `roles.js` — 10 rol + Vətəndaş, RECOMMENDED_CONFIGS, TEAMS
- `roleAssigner.js` — Fisher-Yates shuffle
- `roomCode.js` — 6 simvol unikal kod (oxunması çətin simvollar çıxarılıb: 0, O, I, 1)
- `roomHistory.js` — localStorage (max 10)
- `constants.js` — sabit dəyərlər

---

## 19. DİZAYN SİSTEMİ

- Fon: `bg-noir-900` (#0A0A0F)
- Kartlar: `card-noir` class (bg-noir-800, border-noir-600, rounded-2xl)
- Vurğu: `bg-crimson-500` (#DC143C)
- Mobile-first: `max-w-md mx-auto px-4`
- Min tap target: 44x44px
- Şrift: Cinzel (display, başlıqlar) + Inter (body)

---

## DEV / TEST REJİMİ

### Developer Paneli (yalnız `import.meta.env.DEV`)
- **WHAT**: Lobby-də host üçün fake oyunçu (bot) əlavə etmə paneli — oyunu sürətli test etmək.
- **WHERE**: `src/pages/LobbyPage.jsx` (`DevPanel` komponenti) + `src/services/room.service.js`.
- **WHY**: Tək cihazda 6-8 nəfərlik oyunu sınamaq mümkün deyil; botlar bu boşluğu doldurur.
- **Funksiyalar** (`room.service.js`):
  - `addFakePlayers(roomId, count)` — `isFake: true` işarəli fake oyunçular əlavə edir (`uid: fake_xxxxxx`, ad: "Elvin (bot)" formatında).
  - `clearFakePlayers(roomId)` — bütün `isFake` oyunçuları silir.
- **Panel düymələri**: `+1`, `+3`, `Doldur (maxPlayers-ə qədər)`, `Botları sil`, `Doldur & Başlat` (doldurub dərhal `startGame` çağırır — Firestore-dan ən son `players` oxunur ki, stale olmasın).
- **Qeyd**: Botlara da normal rol paylanır, eliminate oluna bilir. Production build-də panel render olunmur (`import.meta.env.DEV` qoruyucu).

---

## SON YENİLƏNDİ

**2026-05-01** — Faza məntiqi dəyişdi: `startGame` artıq avtomatik gecə qoymur, host explicit "Gecəni Başlat" basır. Canlı rejimdə PhaseIndicator hər yerdə gizlədilir.

**2026-05-01** — PinManager mobile responsive: input və "Qur" düyməsi mobile-da bir-birinin altında, sm: və yuxarı yan-yana.

**2026-06-14** — Developer Paneli əlavə olundu: dev mühitində otağa fake oyunçu (bot) əlavə edib oyunu sürətli test etmək. `addFakePlayers`/`clearFakePlayers` (room.service.js), `DevPanel` (LobbyPage.jsx).
