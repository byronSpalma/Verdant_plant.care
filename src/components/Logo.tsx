import { StyleSheet, Text, View } from "react-native";
import { colors, fonts } from "@/theme";
import Icon from "./Icon";

export default function Logo({ light = false }: { light?: boolean }) {
  const color = light ? colors.white : colors.forest;
  return (
    <View style={styles.row}>
      <View style={[styles.mark, { borderColor: color }]}>
        <Icon name="leaf" size={25} strokeWidth={1.6} color={color} />
      </View>
      <Text style={[styles.text, { color }]}>Verdant</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 10 },
  mark: {
    width: 37,
    height: 37,
    borderWidth: 1,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  text: { fontFamily: fonts.headingBold, fontSize: 20, letterSpacing: -0.5 },
});
