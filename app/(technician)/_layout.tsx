/**
 * SaaS Techify Mobile — (technician) layout.
 */

import { View } from "react-native";
import { Slot } from "expo-router";

export default function TechnicianLayout() {
  return <View style={styles.container}><Slot /></View>;
}

const styles = {
  container: { flex: 1, backgroundColor: "#F8FAFC" },
} as const;
