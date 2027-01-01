/**
 * SaaS Techify Mobile — Admin Dashboard.
 * KPI dashboard, brands, users, wallet withdrawal approvals, reports.
 */

import { useState, useEffect } from "react";
import { View, FlatList, ActivityIndicator, Alert } from "react-native";
import { Button, Chip, Text, Spacer, Card } from "@/components";
import { theme } from "@/theme";
import { useScreenStyles } from "@/theme/screenStyles";

interface Brand {
  id: string;
  name: string;
  status: string;
}

interface Withdrawal {
  id: string;
  owner: string;
  amount: number;
  method: string;
  status: string;
}

export default function AdminDashboardScreen() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([]);
  const [loading, setLoading] = useState(true);
  const styles = useScreenStyles();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setTimeout(() => {
      setBrands([
        { id: "b1", name: "Techify Home Appliances", status: "active" },
        { id: "b2", name: "CoolZone Electronics", status: "active" },
      ]);
      setWithdrawals([
        { id: "w1", owner: "SC - North Delhi", amount: 5000, method: "upi", status: "pending" },
        { id: "w2", owner: "Brand - Techify Home", amount: 12000, method: "bank", status: "pending" },
      ]);
      setLoading(false);
    }, 600);
  };

  const approveWithdrawal = (_id: string) => {
    Alert.alert("Withdrawal", "Withdrawal approved");
  };

  const rejectWithdrawal = (_id: string) => {
    Alert.alert("Withdrawal", "Withdrawal rejected");
  };

  if (loading) return <ActivityIndicator size="large" color={theme.colors.primary} />;

  return (
    <View style={styles.container}>
      <Text variant="heading" color="text" style={styles.title}>
        Admin KPI Dashboard
      </Text>
      <Spacer height={theme.spacing.md} />

      <View style={styles.kpiRow}>
        <KPICard label="Brands" value="2" color="primary" />
        <KPICard label="Pending Withdrawals" value="2" color="warning" />
      </View>

      <Spacer height={theme.spacing.md} />
      <Card style={styles.card}>
        <Text variant="body" color={theme.colors.textSecondary} style={styles.sectionTitle}>
          Brands
        </Text>
        <Spacer height={theme.spacing.sm} />
        <FlatList<Brand>
          data={brands}
          keyExtractor={(item: Brand) => item.id}
          renderItem={({ item }: { item: Brand }) => (
            <View style={styles.brandRow}>
              <Text variant="body" color={theme.colors.text}>{item.name}</Text>
              <Chip color="success">{item.status}</Chip>
            </View>
          )}
          contentContainerStyle={styles.listContent}
        />
      </Card>

      <Spacer height={theme.spacing.md} />
      <Text variant="heading" color="text" style={styles.sectionTitle}>
        Wallet Withdrawal Approvals
      </Text>
      <Spacer height={theme.spacing.sm} />
      <FlatList<Withdrawal>
        data={withdrawals}
        keyExtractor={(item: Withdrawal) => item.id}
        renderItem={({ item }: { item: Withdrawal }) => (
          <View style={styles.withdrawRow}>
            <View>
              <Text variant="body" color={theme.colors.text}>{item.owner}</Text>
              <Text variant="caption" color={theme.colors.textMuted}>
                ₹{item.amount.toLocaleString("en-IN")} • {item.method.toUpperCase()}
              </Text>
            </View>
            <View style={styles.actionsRow}>
              <Button title="Approve" onPress={() => approveWithdrawal(item.id)} />
              <Button title="Reject" variant="outline" onPress={() => rejectWithdrawal(item.id)} />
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
  kpiRow: { flexDirection: "row", gap: theme.spacing.md, marginBottom: theme.spacing.md },
  sectionTitle: { fontSize: theme.typography.fontSize.lg, fontWeight: theme.typography.fontWeight.semibold, color: theme.colors.text, marginBottom: theme.spacing.md },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    ...theme.shadow.sm,
  },
  brandRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  withdrawRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  actionsRow: { flexDirection: "row", gap: theme.spacing.sm },
  listContent: { paddingBottom: theme.spacing.xxl },
  kpiCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    padding: theme.spacing.lg,
    flex: 1,
    minWidth: 150,
    ...theme.shadow.sm,
  },
  kpiValue: { fontSize: theme.typography.fontSize.xxl, fontWeight: theme.typography.fontWeight.bold },
} as const;

type KPICardProps = { label: string; value: string | number; color: "primary" | "success" | "warning" | "error" };
function KPICard({ label, value, color }: KPICardProps) {
  const colorMap: Record<string, string> = {
    primary: theme.colors.primary,
    success: theme.colors.success,
    warning: theme.colors.warning,
    error: theme.colors.error,
  };
  return (
    <View style={[styles.kpiCard, { borderColor: colorMap[color] }]}>
      <Text variant="caption" color={theme.colors.textSecondary}>{label}</Text>
      <Text variant="heading" color={colorMap[color] as any} style={styles.kpiValue}>
        {value}
      </Text>
    </View>
  );
}
