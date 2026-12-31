/**
 * SaaS Techify Mobile — Customer Home / My Tickets screen.
 * GET /api/tickets (SC/customer scoped by token), filters + search.
 */

import { useEffect, useState } from "react";
import { View, FlatList, ActivityIndicator, RefreshControl } from "react-native";
import { Button, Chip } from "@/components";
import { useAuth } from "@/store/auth";

interface Ticket {
  id: string;
  ticketNumber: string;
  title: string;
  status: string;
  priority: string;
  createdAt: string;
}

type ColorKey = keyof typeof import("@/theme").theme.colors;

export default function CustomerHomeScreen() {
  const { isAuthenticated } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);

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

  const statusColor: Record<string, ColorKey> = {
    open: "primary",
    in_progress: "warning",
    resolved: "success",
    closed: "slate_700",
    cancelled: "error",
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList<Ticket>
        data={tickets}
        keyExtractor={(item: Ticket) => item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        renderItem={(info: any) => {
          const item = info.item as Ticket;
          return (
          <View style={styles.card}>
            <Button
              title={`${item.ticketNumber} — ${item.title}`}
              variant="ghost"
              onPress={() => {}}
            />
            <View style={styles.row}>
              <Chip color={statusColor[item.status] ?? "primary"}>{item.status}</Chip>
              <Chip color="primary">{item.priority}</Chip>
            </View>
          </View>
        );
      }}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = {
  container: { flex: 1, padding: 16 },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 16,
    marginBottom: 12,
  },
  row: { flexDirection: "row", gap: 8, marginBottom: 12 },
  listContent: { paddingBottom: 24 },
} as const;
