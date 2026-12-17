import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, fonts } from "@/theme";
import Overline from "./Overline";

export default function Header({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <View style={styles.row}>
      <View>
        <Overline>{subtitle}</Overline>
        <Text style={styles.title}>{title}</Text>
      </View>
      <Pressable accessibilityLabel="Open profile" style={styles.avatarRing}>
        <View style={styles.avatar}>
          <Text style={styles.initials}>AM</Text>
        </View>
        <View style={styles.dot} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 25,
    paddingBottom: 13,
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: 21,
    letterSpacing: -0.7,
    color: colors.ink,
    marginTop: 4,
  },
  avatarRing: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: colors.sage,
    alignItems: "center",
    justifyContent: "center",
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.forest,
    alignItems: "center",
    justifyContent: "center",
  },
  initials: { color: colors.white, fontFamily: fonts.bodyBold, fontSize: 12 },
  dot: {
    position: "absolute",
    right: 0,
    bottom: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.olive,
    borderWidth: 2,
    borderColor: colors.cream,
  },
});
