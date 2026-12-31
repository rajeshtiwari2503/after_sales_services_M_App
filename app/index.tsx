/**
 * SaaS Techify Mobile — Index route.
 * Cold-start redirect: session loading -> auth by role -> login.
 */

import { useEffect } from "react";
import { useRouter } from "expo-router";
import { useAuth } from "@/store/auth";
import { ActivityIndicator, View, StyleSheet } from "react-native";

export default function Index() {
  const router = useRouter();
  const { isLoading, isAuthenticated, routeGroup, isPendingApproval } = useAuth();

  useEffect(() => {
    if (isLoading) return;
    if (!isAuthenticated) {
      router.replace("/(auth)/login");
      return;
    }
    if (isPendingApproval) {
      router.replace("/(auth)/pending-approval");
      return;
    }
    router.replace(`/${routeGroup ?? "(auth)"}/`);
  }, [isLoading, isAuthenticated, routeGroup, isPendingApproval, router]);

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  }
  return null;
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
