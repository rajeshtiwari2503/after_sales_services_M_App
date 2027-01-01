/**
 * SaaS Techify Mobile — Support Dashboard.
 * Ticket queue, customer lookup, notes, escalate.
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
  state: string;
}

export default function SupportDashboardScreen() {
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
        { id: "s1", ticketNumber: "TK-5001", title: "Water dispenser leak", status: "open", priority: "critical", customerName: "Anita Desai", state: "Maharashtra" },
        { id: "s2", ticketNumber: "TK-5002", title: "Microwave not heating", status: "in_progress", priority: "high", customerName: "Rohan Mehta", state: "Karnataka" },
      ]);
      setLoading(false);
    }, 600);
  };

  const escalate = (_id: string) => {
    Alert.alert("Escalate", "Ticket escalated to manager");
  };

  if (loading) return <ActivityIndicator size="large" color={theme.colors.primary} />;

  return (
    <View style={styles.container}>
      <Text variant="heading" color="text" style={styles.title}>
        Support Queue
      </Text>
      <Spacer height={theme.spacing.md} />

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
                <Text variant="caption" color={theme.colors.textSecondary}>{item.customerName} • {item.state}</Text>
              </View>
              <Chip color={item.priority === "critical" ? "error" : "warning"}>{item.priority}</Chip>
            </View>
            <Spacer height={theme.spacing.sm} />
            <View style={styles.actionsRow}>
              <Button title="Notes" variant="outline" onPress={() => Alert.alert("Coming soon", "Notes screen")} />
              <Button title="Escalate" onPress={() => escalate(item.id)} />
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
  ticketRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  ticketTitle: { fontSize: theme.typography.fontSize.md, fontWeight: theme.typography.fontWeight.semibold, marginBottom: theme.spacing.xs },
  actionsRow: { flexDirection: "row", gap: theme.spacing.sm, marginTop: theme.spacing.sm },
  listContent: { paddingBottom: theme.spacing.xxl },
} as const;
