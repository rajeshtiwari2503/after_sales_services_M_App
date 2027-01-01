/**
 * SaaS Techify Mobile — Customer Invoices & Pay screen.
 * GET /api/billing/invoices, POST /api/payments/upi/create-order {invoiceId}, POST /api/payments/upi/qr {invoiceId}
 */

import { useState, useEffect } from "react";
import { View, FlatList, ActivityIndicator, Alert, Linking } from "react-native";
import { Button, Chip, Text, Spacer } from "@/components";
import { theme } from "@/theme";
import { useScreenStyles } from "@/theme/screenStyles";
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
  const styles = useScreenStyles();

  useEffect(() => {
    loadInvoices();
  }, []);

  const loadInvoices = async () => {
    setLoading(true);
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

  if (loading) return <ActivityIndicator size="large" color={theme.colors.primary} />;

  return (
    <View style={styles.container}>
      <Text variant="heading" color="text" style={styles.title}>
        {i18n.t("invoices")}
      </Text>
      <Spacer height={theme.spacing.md} />

      <FlatList<Invoice>
        data={invoices}
        keyExtractor={(item: Invoice) => item.id}
        renderItem={({ item }: { item: Invoice }) => (
          <View style={styles.card}>
            <View style={styles.invoiceRow}>
              <View>
                <Text variant="body" color={theme.colors.text} style={styles.invTitle}>
                  {item.invoiceNumber}
                </Text>
                <Text variant="caption" color={theme.colors.textMuted}>
                  Due: {item.dueDate}
                </Text>
              </View>
              <Text variant="body" color={item.status === "paid" ? theme.colors.success : theme.colors.error} style={styles.amount}>
                ₹{item.amount.toLocaleString("en-IN")}
              </Text>
            </View>
            <Spacer height={theme.spacing.sm} />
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
  invoiceRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  invTitle: { fontSize: theme.typography.fontSize.md, fontWeight: theme.typography.fontWeight.semibold, marginBottom: theme.spacing.xs },
  amount: { fontSize: theme.typography.fontSize.xl, fontWeight: theme.typography.fontWeight.bold },
  statusRow: { flexDirection: "row", gap: theme.spacing.sm, marginTop: theme.spacing.sm },
  listContent: { paddingBottom: theme.spacing.xxl },
} as const;
