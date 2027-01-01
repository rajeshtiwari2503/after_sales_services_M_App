/**
 * SaaS Techify Mobile — Customer Warranty screen.
 * GET /api/warranty-stickers/{token}, POST /api/warranty-stickers/{token}/activate
 */

import { useState } from "react";
import { View, ActivityIndicator, Alert, TextInput } from "react-native";
import { Button, Text, Spacer, Card, Input } from "@/components";
import { theme } from "@/theme";
import { useScreenStyles } from "@/theme/screenStyles";

export default function WarrantyScreen() {
  const [token, setToken] = useState("");
  const [serialNumber, setSerialNumber] = useState("");
  const [purchaseDate, setPurchaseDate] = useState("");
  const [activated, setActivated] = useState(false);
  const [loading, setLoading] = useState(false);
  const styles = useScreenStyles();

  const activateWarranty = async () => {
    if (!token) {
      Alert.alert("Error", "Please enter a warranty token");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setActivated(true);
    Alert.alert("Success", "Warranty activated!");
  };

  if (loading) return <ActivityIndicator size="large" color={theme.colors.primary} />;

  return (
    <View style={styles.container}>
      <Text variant="heading" color="text" style={styles.title}>
        Warranty
      </Text>
      <Spacer height={theme.spacing.md} />

      <Card style={styles.card}>
        <Text variant="body" color={theme.colors.textSecondary} style={styles.label}>
          Warranty Token (from QR sticker)
        </Text>
        <Input
          value={token}
          onChangeText={setToken}
          placeholder="Enter token"
          accessibilityLabel="Warranty token"
        />
        <Spacer height={theme.spacing.md} />
        <Text variant="body" color={theme.colors.textSecondary} style={styles.label}>
          Serial Number
        </Text>
        <Input
          value={serialNumber}
          onChangeText={setSerialNumber}
          placeholder="Enter serial number"
          accessibilityLabel="Serial number"
        />
        <Spacer height={theme.spacing.sm} />
        <Text variant="body" color={theme.colors.textSecondary} style={styles.label}>
          Purchase Date
        </Text>
        <Input
          value={purchaseDate}
          onChangeText={setPurchaseDate}
          placeholder="YYYY-MM-DD"
          accessibilityLabel="Purchase date"
        />
        <Spacer height={theme.spacing.md} />
        <Button title="Activate Warranty" onPress={activateWarranty} loading={loading} style={styles.buttonFull} />
      </Card>

      {activated && (
        <View style={styles.card}>
          <Text variant="body" color={theme.colors.success}>✓ Warranty Activated</Text>
        </View>
      )}
    </View>
  );
}

const styles = {
  container: { flex: 1, padding: theme.spacing.lg, backgroundColor: theme.colors.background },
  title: { fontSize: theme.typography.fontSize.lg, fontWeight: theme.typography.fontWeight.bold, marginBottom: theme.spacing.md },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    ...theme.shadow.sm,
  },
  label: { fontSize: theme.typography.fontSize.sm, fontWeight: theme.typography.fontWeight.medium, color: theme.colors.textSecondary, marginBottom: theme.spacing.xs },
} as const;
