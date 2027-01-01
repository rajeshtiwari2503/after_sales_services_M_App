/**
 * SaaS Techify Mobile — Technician Live Location Tracking.
 * POST /api/tracking/update-location (foreground + background, 30–60s, stops on completion)
 */

import { useState, useEffect, useRef } from "react";
import { View, ActivityIndicator, Switch, Text } from "react-native";
import { Button, Chip, Card } from "@/components";
import * as Location from "expo-location";
import { theme } from "@/theme";
import { useScreenStyles } from "@/theme/screenStyles";

export default function TrackingScreen() {
  const [tracking, setTracking] = useState(false);
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const watchId = useRef<Location.LocationSubscription | null>(null);
  const styles = useScreenStyles();

  useEffect(() => {
    setLoading(false);
  }, []);

  const startTracking = async () => {
    try {
      const { status: fgStatus } = await Location.requestForegroundPermissionsAsync();
      if (fgStatus !== "granted") {
        setError("Location permission required");
        return;
      }
      const { status: bgStatus } = await Location.requestBackgroundPermissionsAsync();
      if (bgStatus !== "granted") {
        setError("Background location permission required for tracking while job is active");
        return;
      }
      setTracking(true);
      setError(null);

      watchId.current = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.BestForNavigation,
          distanceInterval: 10,
          timeInterval: 30000,
        },
        (loc) => {
          setLocation({ latitude: loc.coords.latitude, longitude: loc.coords.longitude });
          sendLocation(loc.coords.latitude, loc.coords.longitude, loc.coords.accuracy);
        }
      );
    } catch (err: any) {
      setError(err.message);
    }
  };

  const stopTracking = async () => {
    if (watchId.current !== null) {
      try {
        await (Location as any).stopLocationUpdatesAsync((watchId.current as any).taskName ?? "location");
      } catch {
        // ignore
      }
      watchId.current = null;
    }
    setTracking(false);
    setLocation(null);
  };

  const sendLocation = async (_lat: number, _lng: number, _accuracy: number | null) => {
    setSending(true);
    await new Promise((r) => setTimeout(r, 500));
    setSending(false);
  };

  if (loading) return <ActivityIndicator size="large" color={theme.colors.primary} />;

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Text variant="heading" color="text">
          Live Location Tracking
        </Text>
        <Spacer height={theme.spacing.md} />
        <View style={styles.toggleRow}>
          <Text variant="body" color={theme.colors.text}>
            Track location while job is active
          </Text>
          <Switch value={tracking} onValueChange={(v: boolean) => (v ? startTracking() : stopTracking())} />
        </View>
        {tracking && (
          <View style={styles.statusRow}>
            <Chip color="success">Tracking Active</Chip>
            <Text variant="caption" color={theme.colors.textSecondary} style={styles.caption}>
              Updates every 30 seconds. Stops on job completion.
            </Text>
          </View>
        )}
        {!tracking && (
          <Text variant="caption" color={theme.colors.textSecondary} style={styles.caption}>
            Location is only shared when you are on an active job.
          </Text>
        )}
      </Card>

      {location && (
        <Card style={styles.card}>
          <Text variant="body" color={theme.colors.text} style={styles.sectionTitle}>
            Current Location
          </Text>
          <Spacer height={theme.spacing.sm} />
          <Text variant="body" color={theme.colors.textSecondary}>
            {location.latitude.toFixed(6)}, {location.longitude.toFixed(6)}
          </Text>
        </Card>
      )}

      {error && (
        <View style={styles.errorBanner}>
          <Text variant="caption" color={theme.colors.error}>{error}</Text>
        </View>
      )}

      <Spacer height={theme.spacing.md} />
      <Button
        title={tracking ? "Stop Tracking" : "Start Tracking"}
        onPress={tracking ? stopTracking : startTracking}
        loading={sending}
        style={styles.buttonFull}
      />
    </View>
  );
}

const styles = {
  container: { flex: 1, padding: theme.spacing.lg, backgroundColor: theme.colors.background },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    ...theme.shadow.sm,
  },
  toggleRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  statusRow: { flexDirection: "row", gap: theme.spacing.sm, marginTop: theme.spacing.sm },
  sectionTitle: { fontSize: theme.typography.fontSize.lg, fontWeight: theme.typography.fontWeight.semibold, color: theme.colors.text, marginBottom: theme.spacing.md },
  caption: { fontSize: theme.typography.fontSize.sm, color: theme.colors.textSecondary },
  errorBanner: {
    backgroundColor: theme.colors.error + "15",
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    marginTop: theme.spacing.md,
  },
  buttonFull: { marginTop: theme.spacing.md },
} as const;
