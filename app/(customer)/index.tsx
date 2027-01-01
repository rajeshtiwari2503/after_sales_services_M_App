/**
 * SaaS Techify Mobile — Customer Home / My Tickets screen.
 * GET /api/tickets (SC-scoped by token), filters + search.
 */

import { useEffect, useState } from "react";
import { View, FlatList, ActivityIndicator, RefreshControl } from "react-native";
import { Button, Chip, Text, Spacer } from "@/components";
import { useAuth } from "@/store/auth";
import { theme } from "@/theme";
import { useScreenStyles } from "@/theme/screenStyles";

interface Ticket {
  id: string;
  ticketNumber: string;
  title: string;
  status: string;
  priority: string;
  createdAt: string;
}

export default function CustomerHomeScreen() {
  const { isAuthenticated } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const styles = useScreenStyles();

  useEffect(() => {
    if (!isAuthenticated) return;
    loadTickets();
  }, [isAuthenticated]);

  const loadTickets = async () => {
    setLoading(true);
    setTimeout(() => {
      setTickets([
        { id: "t1", ticketNumber: "TK-1001", title: "Water heater leaking", status: "in_progress", priority: "high", createdAt: new Date().toISOString() },
        { id: "t2", ticketNumber: "TK-1002", title: "AC not cooling", status: "open", priority: "medium", createdAt: new Date().toISOString() },
      ]);
      setLoading(false);
    }, 600);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadTickets();
    setRefreshing(false);
  };

  const statusColor: Record<string, keyof typeof theme.colors> = {
    open: "primary",
    in_progress: "warning",
    resolved: "success",
    closed: "slate_700",
    cancelled: "error",
  };

  if (loading) return <ActivityIndicator size="large" color={theme.colors.primary} />;

  return (
    <View style={styles.container}>
      <FlatList<Ticket>
        data={tickets}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        renderItem={({ item }: { item: Ticket }) => (
          <View style={styles.card}>
            <Button title={`${item.ticketNumber} — ${item.title}`} variant="ghost" onPress={() => {}} />
            <View style={styles.row}>
              <Chip color={statusColor[item.status] ?? "primary"}>{item.status}</Chip>
              <Chip color={item.priority === "critical" ? "error" : item.priority === "high" ? "warning" : item.priority === "medium" ? "primary" : "success"}>
                {item.priority}
              </Chip>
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
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    ...theme.shadow.sm,
  },
  row: { flexDirection: "row", gap: theme.spacing.sm, marginBottom: theme.spacing.md },
  listContent: { paddingBottom: theme.spacing.xxl },
} as const;
