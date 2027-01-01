/**
 * SaaS Techify Mobile — Biometric Unlock (Optional)
 *
 * Local authentication for app unlock. Uses Face ID / Touch ID / Fingerprint.
 * Optional — disabled if device doesn't support it.
 */

import { useState, useEffect } from "react";
import { View, ActivityIndicator, Alert } from "react-native";
import * as LocalAuthentication from "expo-local-authentication";
import { Button } from "@/components";
import i18n from "@/i18n";

export function useBiometricUnlock() {
  const [supported, setSupported] = useState(false);
  const [enrolled, setEnrolled] = useState(false);

  useEffect(() => {
    (async () => {
      const [supports, isEnrolled] = await Promise.all([
        LocalAuthentication.hasHardwareAsync(),
        LocalAuthentication.isEnrolledAsync(),
      ]);
      setSupported(supports);
      setEnrolled(isEnrolled);
    })();
  }, []);

  async function authenticate(): Promise<boolean> {
    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: i18n.t("biometric_prompt") || "Authenticate to open Techify",
        cancelLabel: i18n.t("cancel") || "Cancel",
        disableDeviceFallback: true,
      });
      return result.success;
    } catch {
      return false;
    }
  }

  return { supported, enrolled, authenticate };
}

export function BiometricUnlockScreen({ onUnlock }: { onUnlock: () => void }) {
  const { authenticate } = useBiometricUnlock();
  const [loading, setLoading] = useState(false);

  const handleUnlock = async () => {
    setLoading(true);
    try {
      const success = await authenticate();
      if (success) {
        onUnlock();
      } else {
        Alert.alert("Authentication failed", "Please try again");
      }
    } catch {
      Alert.alert("Error", "Biometric authentication unavailable");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#4F46E5" style={styles.spinner} />
      <Button title="Unlock with Biometrics" onPress={handleUnlock} loading={loading} style={styles.btn} />
    </View>
  );
}

const styles = {
  container: { flex: 1, padding: 24, justifyContent: "center", alignItems: "center" },
  spinner: { marginBottom: 24 },
  btn: { width: "60%" },
} as const;
