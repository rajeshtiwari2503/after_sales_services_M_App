/**
 * SaaS Techify Mobile — Brand Manager Dashboard.
 * KPI, tickets, assign to SC/technician, service centers, products/categories.
 */

import { useState, useEffect } from "react";
import { View, FlatList, ActivityIndicator, Alert } from "react-native";
import { Button, Chip, Text, Spacer, Card } from "@/components";
import { theme } from "@/theme";
import { useScreenStyles } from "@/theme/screenStyles";

interface Ticket {
  id: string;
  ticketNumber: string;
  title: string;
  status: string;
  priority: string;
  customerName: string;
}

export default function BrandDashboardScreen() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const styles = useScreenStyles();

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = async () => {
    setLoading(true);
    setTimeout(() => {
      setTickets([
        { id: "t1", ticketNumber: "TK-4001", title: "AC installation", status: "open", priority: "high", customerName: "Sita Rao" },
        { id: "t2", ticketNumber: "TK-4002", title: "Fridge not cooling", status: "in_progress", priority: "medium", customerName: "Vikram Patel" },
      ]);
      setLoading(false);
    }, 600);
  };

  if (loading) return <ActivityIndicator size="large" color={theme.colors.primary} />;

  return (
    <View style={styles.container}>
      <Text variant="heading" color="text" style={styles.title}>
        Brand Dashboard
      </Text>
      <Spacer height={theme.spacing.md} />

      <View style={styles.kpiRow}>
        <KPICard label="Open Tickets" value="2" color="primary" />
        <KPICard label="Resolved" value="12" color="success" />
      </View>

      <Spacer height={theme.spacing.md} />
      <Text variant="heading" color="text" style={styles.sectionTitle}>
        Recent Tickets
      </Text>
      <Spacer height={theme.spacing.sm} />
      <FlatList<Ticket>
        data={tickets}
        keyExtractor={(item: Ticket) => item.id}
        renderItem={({ item }: { item: Ticket }) => (
          <View style={styles.card}>
            <View style={styles.ticketRow}>
              <View>
                <Text variant="body" color={theme.colors.text} style={styles.ticketTitle}>
                  {item.ticketNumber} — {item.title}
                </Text>
                <Text variant="caption" color={theme.colors.textSecondary}>{item.customerName}</Text>
              </View>
              <Chip color={item.status === "open" ? "primary" : "success"}>{item.status}</Chip>
            </View>
            <Spacer height={theme.spacing.sm} />
            <Button title="Assign" variant="outline" onPress={() => Alert.alert("Coming soon", "Assign screen")} style={styles.assignBtn} />
          </View>
        )}
        contentContainerStyle={styles.listContent}
      />

      <Spacer height={theme.spacing.md} />
      <Card style={styles.card}>
        <Text variant="body" color={theme.colors.textSecondary} style={styles.sectionTitle}>
          Service Centers
        </Text>
        <Spacer height={theme.spacing.sm} />
        <Button title="Manage Service Centers" onPress={() => Alert.alert("Coming soon", "SC management screen")} />
        <Spacer height={theme.spacing.sm} />
        <Button title="Products & Categories" variant="outline" onPress={() => Alert.alert("Coming soon", "Catalog screen")} />
      </Card>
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
  ticketRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  ticketTitle: { fontSize: theme.typography.fontSize.md, fontWeight: theme.typography.fontWeight.semibold, marginBottom: theme.spacing.xs },
  assignBtn: { alignSelf: "flex-start", marginTop: theme.spacing.sm },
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
