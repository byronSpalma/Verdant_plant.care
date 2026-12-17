import { StyleSheet, Text, type TextStyle } from "react-native";
import { colors, fonts } from "@/theme";

export default function Overline({ children, style }: { children: string; style?: TextStyle }) {
  return <Text style={[styles.text, style]}>{children.toUpperCase()}</Text>;
}

const styles = StyleSheet.create({
  text: {
    color: colors.moss,
    fontFamily: fonts.bodyBold,
    fontSize: 10,
    letterSpacing: 1.5,
  },
});
