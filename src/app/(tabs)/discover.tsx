import { StyleSheet, Text, View } from "react-native";
import Header from "@/components/Header";
import Icon from "@/components/Icon";
import Screen from "@/components/Screen";
import { colors, fonts } from "@/theme";

export default function Discover() {
  return (
    <Screen>
      <Header title="Discover" subtitle="Plant knowledge, made simple" />
      <View style={styles.box}>
        <Icon name="search" size={28} color={colors.moss} />
        <Text style={styles.text}>Kommer härnäst: identifiera växt, Plant of the week och skötselguider.</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  box: { margin: 20, padding: 28, borderRadius: 22, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line, alignItems: "center", gap: 12 },
  text: { fontFamily: fonts.body, fontSize: 13, color: colors.muted, textAlign: "center" },
});
