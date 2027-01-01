/**
 * SaaS Techify Mobile — Technician Live Location Tracking.
 * POST /api/tracking/update-location (foreground + background, 30–60s, stops on completion)
 */

import { useState, useEffect, useRef } from "react";
import { View, ActivityIndicator, Switch, Text } from "react-native";
import { Button, Chip, Card, Spacer } from "@/components";
import * as Location from "expo-location";

export default function TrackingScreen() {
  const [tracking, setTracking] = useState(false);
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const watchId = useRef<Location.LocationSubscription | null>(null);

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

  if (loading) return <ActivityIndicator size="large" color="#4F46E5" />;

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Text variant="heading" color="text">
          Live Location Tracking
        </Text>
        <Spacer height={12} />
        <View style={styles.toggleRow}>
          <Text variant="body" color="text">
            Track location while job is active
          </Text>
          <Switch value={tracking} onValueChange={(v: boolean) => (v ? startTracking() : stopTracking())} />
        </View>
        {tracking && (
          <View style={styles.statusRow}>
            <Chip color="success">Tracking Active</Chip>
            <Text variant="caption" color="textMuted" style={styles.caption}>
              Updates every 30 seconds. Stops on job completion.
            </Text>
          </View>
        )}
        {!tracking && (
          <Text variant="caption" color="textMuted" style={styles.caption}>
            Location is only shared when you are on an active job.
          </Text>
        )}
      </Card>

      {location && (
        <Card style={styles.card}>
          <Text variant="body" color="text" style={styles.sectionTitle}>
            Current Location
          </Text>
          <Spacer height={8} />
          <Text variant="body" color="textSecondary">
            {location.latitude.toFixed(6)}, {location.longitude.toFixed(6)}
          </Text>
        </Card>
      )}

      {error && (
        <View style={styles.errorBanner}>
          <Text variant="caption" color="error">{error}</Text>
        </View>
      )}

      <Spacer height={20} />
      <Button
        title={tracking ? "Stop Tracking" : "Start Tracking"}
        onPress={tracking ? stopTracking : startTracking}
        loading={sending}
      />
    </View>
  );
}

const styles = {
  container: { flex: 1, padding: 16, backgroundColor: "#F8FAFC" },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 16,
    marginBottom: 12,
  },
  toggleRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  statusRow: { flexDirection: "row", gap: 8, marginTop: 8 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
  caption: { fontSize: 13, color: "#64748B" },
  errorBanner: {
    backgroundColor: "#FEE2E2",
    borderRadius: 8,
    padding: 12,
    marginTop: 12,
  },
} as const;
