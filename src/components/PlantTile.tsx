import { Image, StyleSheet, Text, View } from "react-native";
import type { Plant } from "@/data/plants";
import { colors, fonts } from "@/theme";
import Icon from "./Icon";

export default function PlantTile({ plant, width }: { plant: Plant; width: number }) {
  return (
    <View style={{ width }}>
      <View style={styles.imageWrap}>
        <Image source={{ uri: plant.photo }} style={styles.image} />
        <View style={[styles.badge, plant.due && { backgroundColor: colors.olive }]}>
          <Icon name="drop" size={14} />
        </View>
      </View>
      <Text style={styles.name}>{plant.name}</Text>
      <Text style={styles.status}>{plant.status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  imageWrap: { height: 155, borderRadius: 17, overflow: "hidden" },
  image: { width: "100%", height: "100%" },
  badge: {
    position: "absolute",
    right: 9,
    top: 9,
    width: 29,
    height: 29,
    borderRadius: 15,
    backgroundColor: "rgba(248,248,243,0.9)",
    alignItems: "center",
    justifyContent: "center",
  },
  name: { fontFamily: fonts.heading, fontSize: 13, color: colors.ink, marginTop: 9, marginLeft: 2 },
  status: { fontFamily: fonts.body, fontSize: 10, color: colors.muted, marginTop: 2, marginLeft: 2 },
});
