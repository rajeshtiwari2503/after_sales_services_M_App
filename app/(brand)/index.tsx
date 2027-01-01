/**
 * SaaS Techify Mobile — Brand Manager Dashboard.
 * KPI, tickets, assign to SC/technician, service centers, products/categories.
 */

import { useState, useEffect } from "react";
import { View, FlatList, ActivityIndicator, Alert } from "react-native";
import { Button, Chip, Text, Spacer, Card } from "@/components";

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

  if (loading) return <ActivityIndicator size="large" color="#4F46E5" />;

  return (
    <View style={styles.container}>
      <Text variant="heading" color="text" style={styles.title}>
        Brand Dashboard
      </Text>
      <Spacer height={16} />

      <View style={styles.kpiRow}>
        <KPICard label="Open Tickets" value="2" color="primary" />
        <KPICard label="Resolved" value="12" color="success" />
      </View>

      <Spacer height={16} />
      <Text variant="heading" color="text" style={styles.sectionTitle}>
        Recent Tickets
      </Text>
      <Spacer height={8} />
      <FlatList<Ticket>
        data={tickets}
        keyExtractor={(item: Ticket) => item.id}
        renderItem={({ item }: { item: Ticket }) => (
          <View style={styles.card}>
            <View style={styles.ticketRow}>
              <View>
                <Text variant="body" color="text" style={styles.ticketTitle}>
                  {item.ticketNumber} — {item.title}
                </Text>
                <Text variant="caption" color="textSecondary">{item.customerName}</Text>
              </View>
              <Chip color={item.status === "open" ? "primary" : "success"}>{item.status}</Chip>
            </View>
            <Spacer height={8} />
            <Button title="Assign" variant="outline" onPress={() => Alert.alert("Coming soon", "Assign screen")} style={styles.assignBtn} />
          </View>
        )}
        contentContainerStyle={styles.listContent}
      />

      <Spacer height={16} />
      <Card style={styles.card}>
        <Text variant="body" color="textSecondary" style={styles.sectionTitle}>
          Service Centers
        </Text>
        <Spacer height={8} />
        <Button title="Manage Service Centers" onPress={() => Alert.alert("Coming soon", "SC management screen")} />
        <Spacer height={8} />
        <Button title="Products & Categories" variant="outline" onPress={() => Alert.alert("Coming soon", "Catalog screen")} />
      </Card>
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
  ticketRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  ticketTitle: { fontSize: 16, fontWeight: "600", marginBottom: 4 },
  assignBtn: { alignSelf: "flex-start", marginTop: 8 },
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
