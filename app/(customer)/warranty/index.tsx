/**
 * SaaS Techify Mobile — Customer Warranty screen.
 * GET /api/warranty-stickers/{token}, POST /api/warranty-stickers/{token}/activate
 */

import { useState } from "react";
import { View, ActivityIndicator, Alert } from "react-native";
import { Button, Text, Spacer, Card, Input } from "@/components";

export default function WarrantyScreen() {
  const [token, setToken] = useState("");
  const [serialNumber, setSerialNumber] = useState("");
  const [purchaseDate, setPurchaseDate] = useState("");
  const [activated, setActivated] = useState(false);
  const [loading, setLoading] = useState(false);

  const activateWarranty = async () => {
    if (!token) {
      Alert.alert("Error", "Please enter a warranty token");
      return;
    }
    setLoading(true);
    // Mock: POST /api/warranty-stickers/{token}/activate
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setActivated(true);
    Alert.alert("Success", "Warranty activated!");
  };

  if (loading) return <ActivityIndicator size="large" color="#4F46E5" />;

  return (
    <View style={styles.container}>
      <Text variant="heading" color="text" style={styles.title}>
        Warranty
      </Text>
      <Spacer height={16} />

      <Card style={styles.card}>
        <Text variant="body" color="textSecondary" style={styles.label}>
          Warranty Token (from QR sticker)
        </Text>
        <Input
          value={token}
          onChangeText={setToken}
          placeholder="Enter token"
          accessibilityLabel="Warranty token"
        />
        <Spacer height={12} />
        <Text variant="body" color="textSecondary" style={styles.label}>
          Serial Number
        </Text>
        <Input
          value={serialNumber}
          onChangeText={setSerialNumber}
          placeholder="Enter serial number"
          accessibilityLabel="Serial number"
        />
        <Spacer height={8} />
        <Text variant="body" color="textSecondary" style={styles.label}>
          Purchase Date
        </Text>
        <Input
          value={purchaseDate}
          onChangeText={setPurchaseDate}
          placeholder="YYYY-MM-DD"
          accessibilityLabel="Purchase date"
        />
        <Spacer height={16} />
        <Button title="Activate Warranty" onPress={activateWarranty} loading={loading} />
      </Card>

      {activated && (
        <View style={styles.card}>
          <Text variant="body" color="success">✓ Warranty Activated</Text>
        </View>
      )}
    </View>
  );
}

const styles = {
  container: { flex: 1, padding: 16, backgroundColor: "#F8FAFC" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 16 },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 16,
    marginBottom: 12,
  },
  label: { fontSize: 13, fontWeight: "600", color: "#64748B", marginBottom: 6 },
} as const;
