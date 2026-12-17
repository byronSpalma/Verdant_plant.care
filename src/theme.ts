// Designtokens från Figma-prototypen (index.css :root)
export const colors = {
  cream: "#f8f8f3",
  moss: "#667c52",
  sage: "#a3b18a",
  forest: "#344e41",
  olive: "#c5ce9a",
  ink: "#25352d",
  muted: "#718074",
  line: "rgba(52, 78, 65, 0.13)",
  white: "#ffffff",
} as const;

// Namnen matchar det som @expo-google-fonts exporterar
export const fonts = {
  headingMedium: "Manrope_500Medium",
  heading: "Manrope_600SemiBold",
  headingBold: "Manrope_700Bold",
  body: "DMSans_400Regular",
  bodyMedium: "DMSans_500Medium",
  bodySemi: "DMSans_600SemiBold",
  bodyBold: "DMSans_700Bold",
} as const;

// Ersätter CSS box-shadow (iOS: shadow*, Android: elevation)
export const shadow = (opacity = 0.15, radius = 24, y = 10) => ({
  shadowColor: colors.forest,
  shadowOpacity: opacity,
  shadowRadius: radius,
  shadowOffset: { width: 0, height: y },
  elevation: Math.round(radius / 3),
});
