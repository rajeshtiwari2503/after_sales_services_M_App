/**
 * SaaS Techify Mobile — (auth) layout.
 * Centred auth forms with brand colours.
 */

import { View, StyleSheet } from "react-native";
import { Slot } from "expo-router";

export default function AuthLayout() {
  return (
    <View style={styles.container}>
      <View style={styles.card}><Slot /></View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
    padding: 20,
    justifyContent: "center",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 24,
    alignSelf: "center",
    width: "100%",
    maxWidth: 420,
  },
});
