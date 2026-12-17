# Verdant – Expo-port av Figma-prototypen

Innehåll: `src/` (rutter i `src/app/`, komponenter, tema och mockdata).
Testat mot Expo SDK 58: `tsc --noEmit` utan fel och Android-bundling med Metro lyckas.

## Kom igång

```bash
npx create-expo-app@latest verdant --template default
cd verdant

# Ta bort mallens exempelkod och lägg in denna src/
rm -rf src
cp -r /sökväg/till/denna/mapp/src ./src

# Beroenden (expo install väljer versioner som matchar din SDK)
npx expo install expo-linear-gradient react-native-svg expo-font expo-splash-screen \
  @expo-google-fonts/manrope @expo-google-fonts/dm-sans

npx expo start
```

Skanna QR-koden med Expo Go på telefonen.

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
