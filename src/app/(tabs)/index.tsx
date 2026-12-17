import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import Header from "@/components/Header";
import Icon, { type IconName } from "@/components/Icon";
import Overline from "@/components/Overline";
import PlantTile from "@/components/PlantTile";
import Screen from "@/components/Screen";
import Toast from "@/components/Toast";
import { photos, plants } from "@/data/plants";
import { colors, fonts, shadow } from "@/theme";

function SectionTitle({ overline, title, action, onAction }: { overline: string; title: string; action?: string; onAction?: () => void }) {
  return (
    <View style={styles.sectionTitle}>
      <View>
        <Overline>{overline}</Overline>
        <Text style={styles.h3}>{title}</Text>
      </View>
      {action ? (
        <Pressable onPress={onAction} hitSlop={8}>
          <Text style={styles.sectionAction}>{action}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

function QuickCard({ icon, title, subtitle, hero, onPress }: { icon: IconName; title: string; subtitle: string; hero?: boolean; onPress: () => void }) {
  const fg = hero ? colors.white : colors.forest;
  return (
    <Pressable onPress={onPress} style={[styles.quick, hero && styles.quickHero]}>
      <View style={[styles.quickIcon, hero && { backgroundColor: "rgba(255,255,255,0.14)" }]}>
        <Icon name={icon} color={hero ? colors.olive : colors.forest} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.quickTitle, { color: fg }]}>{title}</Text>
        <Text style={[styles.quickSub, { color: fg }]}>{subtitle}</Text>
      </View>
      <Icon name="arrow" size={18} color={fg} />
    </Pressable>
  );
}

export default function Home() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const [message, setMessage] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const toast = (text: string) => {
    if (timer.current) clearTimeout(timer.current);
    setMessage(text);
    timer.current = setTimeout(() => setMessage(""), 2200);
  };

  const today = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  const tileWidth = (width - 40) * 0.42;
  const dueNow = plants[0];

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <Screen>
        {/* TODO: hämta namn från den inloggade användaren */}
        <Header title="Good morning, Ava" subtitle={today} />

        <View style={styles.heroCopy}>
          <Text style={styles.heroText}>
            Your plants are{"\n"}
            <Text style={{ color: colors.moss }}>growing beautifully.</Text>
          </Text>
        </View>

        <View style={styles.stats}>
          {[
            { icon: "plants" as const, value: "12", label: "Total plants", tint: colors.olive },
            { icon: "drop" as const, value: "2", label: "Water today", tint: colors.olive },
            { icon: "leaf" as const, value: "3", label: "New this month", tint: colors.sage },
          ].map((s, i) => (
            <View key={s.label} style={[styles.stat, i < 2 && styles.statDivider]}>
              <View style={styles.statIcon}>
                <Icon name={s.icon} size={18} color={s.tint} />
              </View>
              <View>
                <Text style={styles.statValue}>{s.value}</Text>
                <Text style={styles.statLabel}>{s.label}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <SectionTitle overline="Daily care" title="Needs your attention" action="See all" onAction={() => router.navigate("/(tabs)/plants")} />
          <View style={styles.careCard}>
            <Image source={{ uri: photos.monstera }} style={styles.careImage} />
            <View style={styles.careContent}>
              <View style={styles.statusRow}>
                <View style={styles.statusDot} />
                <Text style={styles.statusText}>WATER TODAY</Text>
              </View>
              <Text style={styles.careName}>{dueNow.name}</Text>
              <Text style={styles.careSub}>Last watered 7 days ago</Text>
              <Pressable style={styles.careButton} onPress={() => toast("Monstera marked as watered")}>
                <Icon name="drop" size={17} />
                <Text style={styles.careButtonText}>Mark as watered</Text>
              </Pressable>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <SectionTitle overline="Explore & grow" title="Quick actions" />
          <View style={{ gap: 9 }}>
            <QuickCard hero icon="camera" title="Identify a plant" subtitle="Point, snap & discover" onPress={() => router.navigate("/(tabs)/discover")} />
            <QuickCard icon="scan" title="Scan my room" subtitle="Find its perfect spot" onPress={() => router.navigate("/(tabs)/scan")} />
            <QuickCard icon="plus" title="Add a plant" subtitle="Grow your collection" onPress={() => toast("Add plant form opened")} />
          </View>
        </View>

        <View style={styles.section}>
          <SectionTitle overline="At home" title="My green family" action="View collection" onAction={() => router.navigate("/(tabs)/plants")} />
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, gap: 11 }}>
          {plants.slice(1).map((p) => (
            <PlantTile key={p.name} plant={p} width={tileWidth} />
          ))}
        </ScrollView>
      </Screen>
      <Toast message={message} />
    </View>
  );
}

const styles = StyleSheet.create({
  heroCopy: { paddingHorizontal: 20, paddingTop: 25, paddingBottom: 20 },
  heroText: {
    fontFamily: fonts.headingMedium,
    fontSize: 34,
    lineHeight: 37,
    letterSpacing: -1.6,
    color: colors.ink,
  },
  stats: {
    flexDirection: "row",
    marginHorizontal: 20,
    marginTop: 7,
    marginBottom: 32,
    paddingVertical: 18,
    paddingHorizontal: 8,
    borderRadius: 20,
    backgroundColor: colors.forest,
    ...shadow(0.15, 30, 14),
  },
  stat: { flex: 1, flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 8 },
  statDivider: { borderRightWidth: 1, borderRightColor: "rgba(255,255,255,0.13)" },
  statIcon: {
    width: 27,
    height: 27,
    borderRadius: 9,
    backgroundColor: "rgba(197,206,154,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  statValue: { color: colors.white, fontFamily: fonts.heading, fontSize: 20, lineHeight: 22 },
  statLabel: { color: "rgba(255,255,255,0.65)", fontFamily: fonts.body, fontSize: 9.5, marginTop: 3 },

  section: { marginHorizontal: 20, marginBottom: 35 },
  sectionTitle: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 15 },
  h3: { fontFamily: fonts.heading, fontSize: 21, letterSpacing: -0.6, color: colors.ink, marginTop: 3 },
  sectionAction: { color: colors.moss, fontFamily: fonts.bodyBold, fontSize: 11, paddingVertical: 8 },

  careCard: {
    flexDirection: "row",
    gap: 15,
    padding: 10,
    borderRadius: 22,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.line,
    ...shadow(0.06, 24, 9),
  },
  careImage: { width: 120, height: 151, borderRadius: 15 },
  careContent: { flex: 1, paddingTop: 7, paddingRight: 5 },
  statusRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.olive },
  statusText: { color: colors.moss, fontFamily: fonts.bodyBold, fontSize: 9, letterSpacing: 1 },
  careName: { fontFamily: fonts.heading, fontSize: 20, color: colors.ink, marginTop: 11 },
  careSub: { fontFamily: fonts.body, fontSize: 11, color: colors.muted, marginTop: 2 },
  careButton: {
    alignSelf: "flex-start",
    marginTop: 22,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.olive,
    borderRadius: 11,
    paddingVertical: 9,
    paddingHorizontal: 11,
  },
  careButtonText: { color: colors.forest, fontFamily: fonts.bodyBold, fontSize: 11 },

  quick: {
    minHeight: 76,
    padding: 14,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  quickHero: { backgroundColor: colors.moss, borderWidth: 0 },
  quickIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "rgba(163,177,138,0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  quickTitle: { fontFamily: fonts.heading, fontSize: 14 },
  quickSub: { fontFamily: fonts.body, fontSize: 11, marginTop: 4, opacity: 0.62 },
});
