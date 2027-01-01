/**
 * SaaS Techify Mobile — Admin Dashboard.
 * KPI dashboard, brands, users, wallet withdrawal approvals, reports.
 */

import { useState, useEffect } from "react";
import { View, FlatList, ActivityIndicator, Alert } from "react-native";
import { Button, Chip, Text, Spacer, Card } from "@/components";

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

  if (loading) return <ActivityIndicator size="large" color="#4F46E5" />;

  return (
    <View style={styles.container}>
      <Text variant="heading" color="text" style={styles.title}>
        Admin KPI Dashboard
      </Text>
      <Spacer height={16} />

      <View style={styles.kpiRow}>
        <KPICard label="Brands" value="2" color="primary" />
        <KPICard label="Pending Withdrawals" value="2" color="warning" />
      </View>

      <Spacer height={16} />
      <Card style={styles.card}>
        <Text variant="body" color="textSecondary" style={styles.sectionTitle}>
          Brands
        </Text>
        <Spacer height={8} />
        <FlatList<Brand>
          data={brands}
          keyExtractor={(item: Brand) => item.id}
          renderItem={({ item }: { item: Brand }) => (
            <View style={styles.brandRow}>
              <Text variant="body" color="text">{item.name}</Text>
              <Chip color="success">{item.status}</Chip>
            </View>
          )}
          contentContainerStyle={styles.listContent}
        />
      </Card>

      <Spacer height={16} />
      <Text variant="heading" color="text" style={styles.sectionTitle}>
        Wallet Withdrawal Approvals
      </Text>
      <Spacer height={8} />
      <FlatList<Withdrawal>
        data={withdrawals}
        keyExtractor={(item: Withdrawal) => item.id}
        renderItem={({ item }: { item: Withdrawal }) => (
          <View style={styles.withdrawRow}>
            <View>
              <Text variant="body" color="text">{item.owner}</Text>
              <Text variant="caption" color="textMuted">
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
  container: { flex: 1, padding: 16, backgroundColor: "#F8FAFC" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 16 },
  kpiRow: { flexDirection: "row", gap: 12, marginBottom: 16 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 16,
    marginBottom: 12,
  },
  brandRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  withdrawRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  actionsRow: { flexDirection: "row", gap: 8 },
  listContent: { paddingBottom: 24 },
  kpiCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    flex: 1,
    minWidth: 150,
  },
  kpiValue: { fontSize: 24, fontWeight: "bold" },
} as const;

type KPICardProps = { label: string; value: string | number; color: "primary" | "success" | "warning" | "error" };
function KPICard({ label, value, color }: KPICardProps) {
  const colorMap: Record<string, string> = {
    primary: "#4F46E5",
    success: "#22C55E",
    warning: "#F59E0B",
    error: "#EF4444",
  };
  return (
    <View style={[styles.kpiCard, { borderColor: colorMap[color] }]}>
      <Text variant="caption" color="textMuted">{label}</Text>
      <Text variant="heading" color={colorMap[color] as any} style={styles.kpiValue}>
        {value}
      </Text>
    </View>
  );
}
