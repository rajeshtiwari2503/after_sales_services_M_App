/**
 * SaaS Techify Mobile — Push Notification Handler
 *
 * Registers device token after login, removes at logout, handles deep links
 * like techify://ticket/{id} from notification taps, shows permission rationale.
 */

import { useEffect, useState } from "react";
import { Linking } from "react-native";
import * as Notifications from "expo-notifications";
import { useAuthStore } from "@/store/auth";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export function usePushNotifications() {
  const [permissionStatus, setPermissionStatus] = useState<Notifications.PermissionStatus | null>(null);
  const { registerDeviceToken, isAuthenticated } = useAuthStore();

  useEffect(() => {
    // Request permission on mount
    requestPermission();

    // Handle notification tap -> deep link
    const subscription = Notifications.addNotificationResponseReceivedListener((response) => {
      const { data } = response.notification.request.content;
      const deepLink = data?.deepLink;
      if (deepLink) {
        Linking.openURL(deepLink).catch(() => {});
      }
    });

    return () => subscription.remove();
  }, []);

  async function requestPermission() {
    const existing = await Notifications.getPermissionsAsync();
    setPermissionStatus(existing.status);
    if (existing.status !== "granted") {
      const status = await Notifications.requestPermissionsAsync();
      setPermissionStatus(status.status);
    }
  }

  async function register() {
    if (isAuthenticated) {
      await registerDeviceToken();
    }
  }

  return {
    permissionStatus,
    isGranted: permissionStatus === "granted",
    requestPermission,
    register,
  };
}

export function useNotificationPermissionRationale() {
  const [showRationale, setShowRationale] = useState(false);
  const { requestPermission } = usePushNotifications();

  useEffect(() => {
    (async () => {
      const status = await Notifications.getPermissionsAsync();
      if (status.status === "denied") {
        setShowRationale(true);
      }
    })();
  }, []);

  return {
    showRationale,
    setShowRationale,
    requestPermission,
  };
}

export function handleNotificationTap(url: string) {
  // Deep link pattern: techify://ticket/{id}
  const match = url.match(/^techify:\/\/(ticket|chat)\/([a-zA-Z0-9]+)$/);
  if (match) {
    const [, type, id] = match;
    return { type, id: id as string };
  }
  return null;
}

export async function showLocalNotification(title: string, body: string, data?: Record<string, unknown>) {
  await Notifications.scheduleNotificationAsync({
    content: {
      title,
      body,
      data: { ...data, deepLink: data?.ticketId ? `techify://ticket/${data.ticketId}` : undefined },
    },
    trigger: null, // immediate
  });
}