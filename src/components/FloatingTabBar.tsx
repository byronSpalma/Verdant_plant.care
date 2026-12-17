import type { BottomTabBarProps } from "expo-router/js-tabs";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, fonts, shadow } from "@/theme";
import Icon, { type IconName } from "./Icon";

const icons: Record<string, IconName> = {
  index: "home",
  discover: "search",
  scan: "scan",
  plants: "plants",
};

export default function FloatingTabBar({ state, descriptors, emitter, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View pointerEvents="box-none" style={[styles.wrap, { bottom: Math.max(12, insets.bottom) }]}>
      <View style={styles.bar}>
        {state.routes.map((route, index) => {
          const focused = state.index === index;
          const label = descriptors[route.key].options.title ?? route.name;

          const onPress = () => {
            const event = emitter.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
            if (!focused && !event.defaultPrevented) navigateToTab(route.key);
          };

          return (
            <Pressable
              key={route.key}
              accessibilityRole="button"
              accessibilityState={{ selected: focused }}
              onPress={onPress}
              style={styles.item}
            >
              <View style={[styles.iconBox, focused && { backgroundColor: colors.olive }]}>
                <Icon
                  name={icons[route.name] ?? "leaf"}
                  size={23}
                  color={focused ? colors.forest : "#8a968d"}
                />
              </View>
              <Text style={[styles.label, { color: focused ? colors.forest : "#8a968d" }]}>{label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: "absolute", left: 12, right: 12, alignItems: "center" },
  bar: {
    flexDirection: "row",
    width: "100%",
    maxWidth: 640,
    height: 73,
    padding: 7,
    borderRadius: 23,
    backgroundColor: "rgba(248,248,243,0.96)",
    borderWidth: 1,
    borderColor: "rgba(52,78,65,0.14)",
    ...shadow(0.18, 40, 15),
  },
  item: { flex: 1, alignItems: "center", justifyContent: "center", gap: 3 },
  iconBox: { width: 37, height: 32, borderRadius: 11, alignItems: "center", justifyContent: "center" },
  label: { fontFamily: fonts.bodySemi, fontSize: 10 },
});
