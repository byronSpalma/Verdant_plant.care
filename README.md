# Verdant – Expo-port av Figma-prototypen

Innehåll: `src/` (rutter i `src/app/`, komponenter, tema och mockdata).
Projektet använder Expo SDK 58.

## Kom igång

Installera [Node.js LTS](https://nodejs.org/) och öppna en terminal i projektmappen:

```powershell
npm install
npx expo start
```

Skanna QR-koden med Expo Go på telefonen.
Om Node.js just har installerats kan du behöva starta om VS Code innan kommandona fungerar.

För att förhandsvisa appen i en webbläsare med automatisk uppdatering:

```powershell
npm run web
```

Öppna adressen som visas i terminalen. Expo kör webbservern; VS Codes Live Server behövs inte.

## Struktur

```
src/
  app/
    _layout.tsx          Laddar typsnitt, root-stack
    index.tsx            Welcome (bildspel, Log in / Create account / Skip)
    (tabs)/
      _layout.tsx        Flikar med egen flytande tab-bar
      index.tsx          Home (fullt portad)
      discover.tsx       Platshållare
      scan.tsx           Platshållare
      plants.tsx         Platshållare
  components/            Icon, Logo, Header, Screen, Toast, PlantTile, FloatingTabBar ...
  data/plants.ts         Mockdata (byts mot backend senare)
  theme.ts               Färger, typsnitt, skuggor från Figma
```

## Bra att veta

- Alla knappar på Welcome går just nu rakt in i appen. Riktig inloggning är nästa steg (`TODO` i `src/app/index.tsx`).
- "Ava", datumet och siffrorna på Home är mockdata.
- Tab-baren använder `expo-router/js-tabs` och SDK 58:s `BottomTabBarProps` (`emitter` + `navigateToTab`). Äldre React Navigation-exempel som använder `navigation.emit` fungerar inte här.
- Bilderna hämtas från Unsplash. Byts mot användarens egna foton när lagring finns.
