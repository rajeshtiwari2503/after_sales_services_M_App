/**
 * SaaS Techify Mobile — Technician Performance & Earnings screen.
 * GET /api/technicians/stats, GET /api/technicians/me
 */

import { useState, useEffect } from "react";
import { View, FlatList, ActivityIndicator, Alert } from "react-native";
import { Button, Text, Spacer } from "@/components";
import i18n from "@/i18n";

interface TechnicianStats {
  assigned: number;
  inProgress: number;
  completed: number;
  pendingParts: number;
  total: number;
}

interface EarningItem {
  id: string;
  ticketNumber: string;
  amount: number;
  status: string;
  date: string;
}

export default function TechnicianStatsScreen() {
  const [stats, setStats] = useState<TechnicianStats | null>(null);
  const [earnings, setEarnings] = useState<EarningItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    setLoading(true);
    // Mock: GET /api/technicians/stats
    setTimeout(() => {
      setStats({
        assigned: 3,
        inProgress: 2,
        completed: 12,
        pendingParts: 1,
        total: 18,
      });
      setEarnings([
        { id: "e1", ticketNumber: "TK-2001", amount: 1500, status: "paid", date: new Date(Date.now() - 86400000).toISOString() },
        { id: "e2", ticketNumber: "TK-2002", amount: 800, status: "paid", date: new Date(Date.now() - 172800000).toISOString() },
        { id: "e3", ticketNumber: "TK-2003", amount: 2200, status: "pending", date: new Date(Date.now() - 259200000).toISOString() },
      ]);
      setLoading(false);
    }, 600);
  };

  const totalEarnings = earnings.reduce((sum, e) => sum + e.amount, 0);

  if (loading) return <ActivityIndicator size="large" color="#4F46E5" />;
  if (!stats) return null;

  return (
    <View style={styles.container}>
      <Text variant="heading" color="text" style={styles.title}>
        {i18n.t("performance")}
      </Text>
      <Spacer height={16} />

      <View style={styles.statsRow}>
        <StatCard label="Jobs Today" value={stats.assigned.toString()} color="primary" />
        <StatCard label="Completed" value={stats.completed.toString()} color="success" />
      </View>
      <View style={styles.statsRow}>
        <StatCard label="In Progress" value={stats.inProgress.toString()} color="warning" />
        <StatCard label="Pending Parts" value={stats.pendingParts.toString()} color="error" />
      </View>

      <Spacer height={16} />
      <View style={styles.card}>
        <Text variant="heading" color="text" style={styles.sectionTitle}>
          {i18n.t("earnings")}
        </Text>
        <Spacer height={8} />
        <Text variant="body" color="success" style={styles.balance}>
          ₹{totalEarnings.toLocaleString("en-IN")}
        </Text>
        <Text variant="caption" color="textMuted" style={styles.caption}>
          Total earnings this month
        </Text>
        <Spacer height={12} />
        <FlatList<EarningItem>
          data={earnings}
          keyExtractor={(item: EarningItem) => item.id}
          renderItem={({ item }: { item: EarningItem }) => (
          <View style={styles.earningRow}>
            <View>
              <Text variant="body" color="text">{item.ticketNumber}</Text>
              <Text variant="caption" color="textMuted">{new Date(item.date).toLocaleDateString()}</Text>
            </View>
            <Text variant="body" color={item.status === "paid" ? "success" : "warning"}>
              ₹{item.amount.toLocaleString("en-IN")}
            </Text>
          </View>
        )}
          contentContainerStyle={styles.listContent}
        />
      </View>

      <Spacer height={16} />
      <Button title="Toggle Availability" onPress={() => Alert.alert("Coming soon", "Availability toggle screen")} style={styles.btn} />
    </View>
  );
}

const styles = {
  container: { flex: 1, padding: 16, backgroundColor: "#F8FAFC" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 16 },
  statsRow: { flexDirection: "row", gap: 12, marginBottom: 16 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
  balance: { fontSize: 32, fontWeight: "bold" },
  caption: { fontSize: 13, color: "#64748B", marginBottom: 12 },
  earningRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  listContent: { paddingBottom: 24 },
  btn: { marginTop: 8 },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 16,
  },
  statCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    flex: 1,
    minWidth: 150,
  },
  statLabel: { marginBottom: 4 },
  statValue: { fontSize: 24, fontWeight: "bold" },
} as const;

type StatCardProps = { label: string; value: string; color: "primary" | "success" | "warning" | "error" };
function StatCard({ label, value, color }: StatCardProps) {
  const colorMap: Record<string, string> = {
    primary: "#4F46E5",
    success: "#22C55E",
    warning: "#F59E0B",
    error: "#EF4444",
  };
  return (
    <View style={[styles.statCard, { borderColor: colorMap[color] }]}>
      <Text variant="caption" color="textMuted" style={styles.statLabel}>
        {label}
      </Text>
      <Text variant="heading" color={colorMap[color] as "primary" | "success" | "warning" | "error"} style={styles.statValue}>
        {value}
      </Text>
    </View>
  );
}

