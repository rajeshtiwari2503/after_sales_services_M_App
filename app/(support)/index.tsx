/**
 * SaaS Techify Mobile — Support Dashboard.
 * Ticket queue, customer lookup, notes, escalate.
 */

import { useState, useEffect } from "react";
import { View, FlatList, ActivityIndicator, Alert } from "react-native";
import { Button, Chip, Text, Spacer } from "@/components";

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

  if (loading) return <ActivityIndicator size="large" color="#4F46E5" />;

  return (
    <View style={styles.container}>
      <Text variant="heading" color="text" style={styles.title}>
        Support Queue
      </Text>
      <Spacer height={16} />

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
                <Text variant="caption" color="textSecondary">{item.customerName} • {item.state}</Text>
              </View>
              <Chip color={item.priority === "critical" ? "error" : "warning"}>{item.priority}</Chip>
            </View>
            <Spacer height={8} />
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
  container: { flex: 1, padding: 16, backgroundColor: "#F8FAFC" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 16 },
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
  actionsRow: { flexDirection: "row", gap: 8, marginTop: 8 },
  listContent: { paddingBottom: 24 },
} as const;
