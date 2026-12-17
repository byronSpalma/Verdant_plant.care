import { StyleSheet, Text, View } from "react-native";
import Header from "@/components/Header";
import Icon from "@/components/Icon";
import Screen from "@/components/Screen";
import { colors, fonts } from "@/theme";

export default function MyPlants() {
  return (
    <Screen>
      <Header title="My plants" subtitle="Your collection" />
      <View style={styles.box}>
        <Icon name="plants" size={28} color={colors.moss} />
        <Text style={styles.text}>Kommer härnäst: lista, sök och filtrera dina växter.</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  box: { margin: 20, padding: 28, borderRadius: 22, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line, alignItems: "center", gap: 12 },
  text: { fontFamily: fonts.body, fontSize: 13, color: colors.muted, textAlign: "center" },
});
