Yeni bir React komponenti yarat.

Komponent adı: $ARGUMENTS

Qaydalar:
- Faylı `src/components/` içində uyğun qovluğa yarat
  - UI komponenti → src/components/ui/
  - Oyun komponenti → src/components/game/
  - Lobby komponenti → src/components/lobby/
  - Layout komponenti → src/components/layout/

- Tailwind CSS istifadə et — ayrı CSS faylı yaratma
- Noir dizayn sistemini qoru:
  - Fon: bg-noir-800 və ya bg-noir-700
  - Border: border-noir-600
  - Mətn: text-gray-100 və ya text-gray-300
  - Vurğu: text-crimson-500

- Komponentin strukturu belə olsun:
  1. Props destructuring
  2. Local state (lazımsa)
  3. Handler funksiyalar
  4. Return JSX

- PropTypes və ya JSDoc ilə props-ları sənədləndir
- Framer Motion animasiya əlavə et (giriş animasiyası)
- Komponenti export default ilə export et