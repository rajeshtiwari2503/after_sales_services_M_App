/**
 * SaaS Techify Mobile — Technician Performance & Earnings screen.
 * GET /api/technicians/stats, GET /api/technicians/me
 */

import { useState, useEffect } from "react";
import { View, FlatList, ActivityIndicator, Alert } from "react-native";
import { Button, Text, Spacer } from "@/components";
import { theme } from "@/theme";
import { useScreenStyles } from "@/theme/screenStyles";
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
  const styles = useScreenStyles();

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    setLoading(true);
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

  if (loading) return <ActivityIndicator size="large" color={theme.colors.primary} />;
  if (!stats) return null;

  return (
    <View style={styles.container}>
      <Text variant="heading" color="text" style={styles.title}>
        {i18n.t("performance")}
      </Text>
      <Spacer height={theme.spacing.md} />

      <View style={styles.statsRow}>
        <StatCard label="Jobs Today" value={stats.assigned.toString()} color="primary" />
        <StatCard label="Completed" value={stats.completed.toString()} color="success" />
      </View>
      <View style={styles.statsRow}>
        <StatCard label="In Progress" value={stats.inProgress.toString()} color="warning" />
        <StatCard label="Pending Parts" value={stats.pendingParts.toString()} color="error" />
      </View>

      <Spacer height={theme.spacing.md} />
      <View style={styles.card}>
        <Text variant="heading" color="text" style={styles.sectionTitle}>
          {i18n.t("earnings")}
        </Text>
        <Spacer height={theme.spacing.sm} />
        <Text variant="body" color={theme.colors.success} style={styles.balance}>
          ₹{totalEarnings.toLocaleString("en-IN")}
        </Text>
        <Text variant="caption" color={theme.colors.textSecondary} style={styles.caption}>
          Total earnings this month
        </Text>
        <Spacer height={theme.spacing.md} />
        <FlatList
          data={earnings}
          keyExtractor={(item: EarningItem) => item.id}
          renderItem={({ item }: { item: EarningItem }) => (
            <View style={styles.earningRow}>
              <View>
                <Text variant="body" color={theme.colors.text}>{item.ticketNumber}</Text>
                <Text variant="caption" color={theme.colors.textMuted}>{new Date(item.date).toLocaleDateString()}</Text>
              </View>
              <Text variant="body" color={item.status === "paid" ? theme.colors.success : theme.colors.warning}>
                ₹{item.amount.toLocaleString("en-IN")}
              </Text>
            </View>
          )}
          contentContainerStyle={styles.listContent}
        />
      </View>

      <Spacer height={theme.spacing.md} />
      <Button title="Toggle Availability" onPress={() => Alert.alert("Coming soon", "Availability toggle screen")} style={styles.btn} />
    </View>
  );
}

const styles = {
  container: { flex: 1, padding: theme.spacing.lg, backgroundColor: theme.colors.background },
  title: { fontSize: theme.typography.fontSize.lg, fontWeight: theme.typography.fontWeight.bold, marginBottom: theme.spacing.md },
  statsRow: { flexDirection: "row", gap: theme.spacing.md, marginBottom: theme.spacing.md },
  sectionTitle: { fontSize: theme.typography.fontSize.lg, fontWeight: theme.typography.fontWeight.semibold, color: theme.colors.text, marginBottom: theme.spacing.md },
  balance: { fontSize: theme.typography.fontSize.xxxl, fontWeight: theme.typography.fontWeight.bold, color: theme.colors.success },
  caption: { fontSize: theme.typography.fontSize.sm, color: theme.colors.textSecondary, marginBottom: theme.spacing.md },
  earningRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  listContent: { paddingBottom: theme.spacing.xxl },
  btn: { marginTop: theme.spacing.md },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.lg,
    ...theme.shadow.sm,
  },
  statCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    padding: theme.spacing.md,
    flex: 1,
    minWidth: 150,
    ...theme.shadow.sm,
  },
  statLabel: { marginBottom: theme.spacing.xs },
  statValue: { fontSize: theme.typography.fontSize.xxl, fontWeight: theme.typography.fontWeight.bold },
} as const;

type StatCardProps = { label: string; value: string; color: "primary" | "success" | "warning" | "error" };
function StatCard({ label, value, color }: StatCardProps) {
  const colorMap: Record<string, string> = {
    primary: theme.colors.primary,
    success: theme.colors.success,
    warning: theme.colors.warning,
    error: theme.colors.error,
  };
  return (
    <View style={[styles.statCard, { borderColor: colorMap[color] }]}>
      <Text variant="caption" color={theme.colors.textSecondary} style={styles.statLabel}>
        {label}
      </Text>
      <Text variant="heading" color={colorMap[color] as any} style={styles.statValue}>
        {value}
      </Text>
    </View>
  );
}
