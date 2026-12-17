import { StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, fonts, shadow } from "@/theme";
import Icon from "./Icon";

export default function Toast({ message }: { message: string }) {
  const insets = useSafeAreaInsets();
  if (!message) return null;
  return (
    <View pointerEvents="none" style={[styles.wrap, { bottom: 103 + insets.bottom }]}>
      <View style={styles.toast}>
        <Icon name="check" size={18} color={colors.white} />
        <Text style={styles.text}>{message}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: "absolute", left: 0, right: 0, alignItems: "center", zIndex: 40 },
  toast: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: colors.forest,
    borderRadius: 99,
    paddingVertical: 11,
    paddingHorizontal: 17,
    ...shadow(0.25, 30, 12),
  },
  text: { color: colors.white, fontFamily: fonts.bodyMedium, fontSize: 12 },
});
