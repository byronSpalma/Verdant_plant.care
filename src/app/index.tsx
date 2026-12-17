import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useRef, useState } from "react";
import { Animated, Platform, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Icon from "@/components/Icon";
import Logo from "@/components/Logo";
import Overline from "@/components/Overline";
import { photos } from "@/data/plants";
import { colors, fonts, shadow } from "@/theme";

// Ett bildlager som tonar in/ut (ersätter CSS-transition i webbversionen)
function Slide({ uri, active }: { uri: string; active: boolean }) {
  const opacity = useRef(new Animated.Value(active ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(opacity, { toValue: active ? 1 : 0, duration: 1200, useNativeDriver: Platform.OS !== "web" }).start();
  }, [active, opacity]);

  return <Animated.Image source={{ uri }} resizeMode="cover" style={[StyleSheet.absoluteFill, { opacity }]} />;
}

export default function Welcome() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setSlide((v) => (v + 1) % photos.hero.length), 4800);
    return () => clearInterval(timer);
  }, []);

  // TODO: ersätt med riktig inloggning / registrering
  const enter = () => router.replace("/(tabs)");

  const titleSize = Math.min(54, Math.max(38, width * 0.11));

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      {photos.hero.map((uri, i) => (
        <Slide key={uri} uri={uri} active={i === slide} />
      ))}
      <LinearGradient
        pointerEvents="none"
        style={StyleSheet.absoluteFill}
        colors={["rgba(18,31,23,0.3)", "rgba(22,34,26,0.05)", "rgba(18,30,22,0.5)"]}
        locations={[0, 0.36, 1]}
      />

      <View style={[styles.top, { paddingTop: insets.top + 12 }]}>
        <Logo light />
        <Pressable accessibilityRole="button" onPress={enter} style={styles.skip}>
          <Text style={styles.skipText}>Skip</Text>
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 80, paddingBottom: Math.max(12, insets.bottom) },
        ]}
      >
        <View style={styles.card}>
          <View style={styles.eyebrow}>
            <View style={styles.eyebrowLine} />
            <Overline>Your home, in full bloom</Overline>
          </View>

          <Text style={[styles.title, { fontSize: titleSize, lineHeight: titleSize * 1.05 }]}>
            A better home{"\n"}for every plant.
          </Text>

          <Text style={styles.body}>
            Identify, nurture, and find the perfect spot for every plant with a little help from nature and technology.
          </Text>

          <Pressable accessibilityRole="button" onPress={enter} style={styles.primary}>
            <Text style={styles.primaryText}>Log in</Text>
            <Icon name="arrow" size={20} color={colors.white} />
          </Pressable>
          <Pressable accessibilityRole="button" onPress={enter} style={styles.secondary}>
            <Text style={styles.secondaryText}>Create an account</Text>
          </Pressable>

          <View accessibilityRole="radiogroup" accessibilityLabel="Choose background image" style={styles.dots}>
            {photos.hero.map((_, i) => (
              <Pressable
                key={i}
                hitSlop={8}
                onPress={() => setSlide(i)}
                accessibilityLabel={`Show image ${i + 1}`}
                accessibilityRole="radio"
                aria-checked={i === slide}
                style={[styles.dot, i === slide && styles.dotActive]}
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.forest, justifyContent: "flex-end" },
  top: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingBottom: 16,
    zIndex: 1,
  },
  skip: {
    backgroundColor: "rgba(255,255,255,0.14)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
    borderRadius: 99,
    paddingVertical: 9,
    paddingHorizontal: 17,
  },
  skipText: { color: colors.white, fontFamily: fonts.bodyMedium, fontSize: 13 },
  content: { flexGrow: 1, justifyContent: "flex-end", paddingHorizontal: 12 },
  card: {
    backgroundColor: colors.cream,
    alignSelf: "center",
    width: "100%",
    maxWidth: 560,
    borderRadius: 28,
    paddingTop: 34,
    paddingHorizontal: 26,
    paddingBottom: 22,
    ...shadow(0.25, 40, 20),
  },
  eyebrow: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 16 },
  eyebrowLine: { width: 24, height: 1, backgroundColor: colors.moss },
  title: {
    fontFamily: fonts.headingMedium,
    color: colors.ink,
    letterSpacing: -2.2,
    marginBottom: 17,
  },
  body: { fontFamily: fonts.body, color: colors.muted, fontSize: 14, lineHeight: 23, marginBottom: 25 },
  primary: {
    minHeight: 53,
    borderRadius: 15,
    backgroundColor: colors.forest,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    ...shadow(0.18, 24, 10),
  },
  primaryText: { color: colors.white, fontFamily: fonts.bodySemi, fontSize: 14 },
  secondary: {
    minHeight: 53,
    borderRadius: 15,
    marginTop: 8,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryText: { color: colors.forest, fontFamily: fonts.bodySemi, fontSize: 14 },
  dots: { flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 6, paddingTop: 17 },
  dot: { height: 4, width: 5, borderRadius: 9, backgroundColor: colors.sage, opacity: 0.4 },
  dotActive: { width: 24, opacity: 1, backgroundColor: colors.moss },
});
