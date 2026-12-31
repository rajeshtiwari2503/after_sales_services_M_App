/**
 * SaaS Techify Mobile — Root layout (Expo Router).
 * Providers: React Query, Sentry (error boundary), SafeArea.
 * All route groups render inside this.
 */

import { useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Slot, useLocalSearchParams } from "expo-router";
import { useAuthStore } from "@/store/auth";
import * as Sentry from "@sentry/react-native";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      retry: 1,
    },
  },
});

export default function RootLayout() {
  const { isLoading } = useAuthStore();

  useEffect(() => {
    if (process.env.EXPO_PUBLIC_SENTRY_DSN) {
      Sentry.init({
        dsn: process.env.EXPO_PUBLIC_SENTRY_DSN,
        enableAutoPerformanceTracking: true,
        beforeSend(event) {
          // Strip PII: keep only user id
          if (event.user) {
            event.user = { id: event.user.id };
          }
          return event;
        },
      });
    }
    return () => {};
  }, []);

  if (isLoading) {
    return <SafeAreaView style={styles.fill} />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaView style={styles.fill}>
        <Slot />
      </SafeAreaView>
    </QueryClientProvider>
  );
}

const styles = {
  fill: { flex: 1, backgroundColor: "#F8FAFC" },
};
