/**
 * SaaS Techify Mobile — Customer Invoices & Pay screen.
 * GET /api/billing/invoices, POST /api/payments/upi/create-order {invoiceId}, POST /api/payments/upi/qr {invoiceId}
 */

import { useState, useEffect } from "react";
import { View, FlatList, ActivityIndicator, Alert, Linking } from "react-native";
import { Button, Chip, Text, Spacer } from "@/components";
import i18n from "@/i18n";

interface Invoice {
  id: string;
  invoiceNumber: string;
  amount: number;
  status: string;
  dueDate: string;
}

export default function InvoicesScreen() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInvoices();
  }, []);

  const loadInvoices = async () => {
    setLoading(true);
    // Mock: GET /api/billing/invoices
    setTimeout(() => {
      setInvoices([
        { id: "inv1", invoiceNumber: "INV-2024-001", amount: 4500, status: "pending", dueDate: "15 Jan 2025" },
        { id: "inv2", invoiceNumber: "INV-2024-002", amount: 1200, status: "paid", dueDate: "10 Dec 2024" },
      ]);
      setLoading(false);
    }, 600);
  };

  const payUPI = (invoice: Invoice) => {
    Alert.alert("UPI Payment", `Opening UPI for ₹${invoice.amount}`);
    Linking.openURL(`upi://pay?pa=merchant@upi&pn=Techify&am=${invoice.amount}&tn=Invoice ${invoice.invoiceNumber}`);
  };

  if (loading) return <ActivityIndicator size="large" color="#4F46E5" />;

  return (
    <View style={styles.container}>
      <Text variant="heading" color="text" style={styles.title}>
        {i18n.t("invoices")}
      </Text>
      <Spacer height={16} />

      <FlatList<Invoice>
        data={invoices}
        keyExtractor={(item: Invoice) => item.id}
        renderItem={({ item }: { item: Invoice }) => (
          <View style={styles.card}>
            <View style={styles.invoiceRow}>
              <View>
                <Text variant="body" color="text" style={styles.invTitle}>
                  {item.invoiceNumber}
                </Text>
                <Text variant="caption" color="textMuted">
                  Due: {item.dueDate}
                </Text>
              </View>
              <Text variant="body" color={item.status === "paid" ? "success" : "error"} style={styles.amount}>
                ₹{item.amount.toLocaleString("en-IN")}
              </Text>
            </View>
            <Spacer height={12} />
            <View style={styles.statusRow}>
              <Chip color={item.status === "paid" ? "success" : "warning"}>{item.status}</Chip>
              {item.status !== "paid" && (
                <Button title="Pay UPI" onPress={() => payUPI(item)} />
              )}
            </View>
          </View>
        )}
        contentContainerStyle={styles.listContent}
      />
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
  invoiceRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  invTitle: { fontSize: 16, fontWeight: "600", marginBottom: 2 },
  amount: { fontSize: 18, fontWeight: "bold" },
  statusRow: { flexDirection: "row", gap: 8, marginTop: 12 },
  listContent: { paddingBottom: 24 },
} as const;
