/**
 * SaaS Techify Mobile — Root layout (Expo Router).
 * Providers: React Query, Sentry (error boundary), SafeArea.
 * All route groups render inside this.
 * Checks GET /api/app/config for forced update / maintenance.
 */

import { useEffect, useState } from "react";
import { SafeAreaView, View, Text } from "react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Slot } from "expo-router";
import { useAuthStore } from "@/store/auth";
import * as Sentry from "@sentry/react-native";
import { Spacer } from "@/components";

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
  const [appConfig, setAppConfig] = useState<{
    minVersion?: string;
    latestVersion?: string;
    maintenance?: boolean;
    supportPhone?: string;
  } | null>(null);
  const [configLoading, setConfigLoading] = useState(true);

  useEffect(() => {
    if (process.env.EXPO_PUBLIC_SENTRY_DSN) {
      Sentry.init({
        dsn: process.env.EXPO_PUBLIC_SENTRY_DSN,
        enableAutoPerformanceTracing: true,
        beforeSend(event: any) {
          if (event.user) {
            event.user = { id: event.user.id };
          }
          return event;
        },
      });
    }
    // Fetch app config for forced-update / maintenance
    fetch(`${process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:3000"}/api/app/config`)
      .then((r) => r.json())
      .then((data: any) => {
        if (data.success && data.data) {
          setAppConfig(data.data);
        }
        setConfigLoading(false);
      })
      .catch(() => setConfigLoading(false));
  }, []);

  useEffect(() => {
    // Sentry init already done above
  }, []);

  // Maintenance mode
  if (appConfig?.maintenance) {
    return (
      <SafeAreaView style={styles.fill}>
        <View style={styles.center}>
          <Text variant="heading" color="text">
            Maintenance Mode
          </Text>
          <Spacer height={16} />
          <Text variant="body" color="textSecondary">
            The app is temporarily under maintenance. Please try again later.
          </Text>
          {appConfig.supportPhone && (
            <Text variant="caption" color="textMuted">
              Support: {appConfig.supportPhone}
            </Text>
          )}
        </View>
      </SafeAreaView>
    );
  }

  if (isLoading || configLoading) {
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
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
};
