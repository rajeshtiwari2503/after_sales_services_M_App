/**
 * SaaS Techify Mobile — (service-center) layout.
 */

import { View } from "react-native";
import { Slot } from "expo-router";

export default function ServiceCenterLayout() {
  return <View style={styles.container}><Slot /></View>;
}

const styles = {
  container: { flex: 1, backgroundColor: "#F8FAFC" },
} as const;
