/**
 * SaaS Techify Mobile — Customer Ticket Detail screen.
 * GET /api/tickets/{id}, GET /api/tickets/{id}/timeline
 * Chat link, track technician, feedback after resolve.
 */

import { useState, useEffect } from "react";
import { View, FlatList, ActivityIndicator } from "react-native";
import { Button, Chip, Text, Spacer, Card } from "@/components";
import i18n from "@/i18n";

interface Ticket {
  id: string;
  ticketNumber: string;
  title: string;
  status: string;
  priority: string;
  category: string;
  product: string;
  fault: string;
  description: string;
  technicianName?: string;
  createdAt: string;
  resolvedAt?: string;
  timeline: Array<{ action: string; description: string; performedByName: string; createdAt: string }>;
}

type ColorKey = keyof typeof import("@/theme").theme.colors;

export default function TicketDetailScreen() {
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTicket();
  }, []);

  const loadTicket = async () => {
    setLoading(true);
    setTimeout(() => {
      setTicket({
        id: "t1",
        ticketNumber: "TK-1001",
        title: "Water heater leaking",
        status: "in_progress",
        priority: "high",
        category: "Home Appliances",
        product: "Refrigerator 250L",
        fault: "Water leaking",
        description: "Water is leaking from the bottom of the refrigerator.",
        technicianName: "Rahul Sharma",
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        timeline: [
          { action: "created", description: "Ticket created", performedByName: "Customer", createdAt: new Date(Date.now() - 86400000).toISOString() },
          { action: "assigned", description: "Assigned to technician Rahul Sharma", performedByName: "Manager", createdAt: new Date(Date.now() - 72000000).toISOString() },
          { action: "arrived", description: "Technician arrival confirmed via OTP", performedByName: "Technician", createdAt: new Date(Date.now() - 3600000).toISOString() },
        ],
      });
      setLoading(false);
    }, 600);
  };

  const statusColor: Record<string, ColorKey> = {
    open: "primary",
    in_progress: "warning",
    resolved: "success",
    closed: "slate_700",
    cancelled: "error",
  };

  if (loading) return <ActivityIndicator size="large" color="#4F46E5" />;
  if (!ticket) return null;

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Text variant="heading" color="text">
          {ticket.ticketNumber} — {ticket.title}
        </Text>
        <Spacer height={8} />
        <View style={styles.row}>
          <Chip color={statusColor[ticket.status] ?? "primary"}>{ticket.status}</Chip>
          <Chip color="primary">{ticket.priority}</Chip>
        </View>
        <Spacer height={12} />
        <Text variant="body" color="textSecondary" style={styles.meta}>
          {i18n.t("category")}: {ticket.category}
        </Text>
        <Text variant="body" color="textSecondary" style={styles.meta}>
          {i18n.t("product")}: {ticket.product}
        </Text>
        <Text variant="body" color="textSecondary" style={styles.meta}>
          {i18n.t("fault")}: {ticket.fault}
        </Text>
        {ticket.technicianName && (
          <Text variant="body" color="textSecondary" style={styles.meta}>
            Technician: {ticket.technicianName}
          </Text>
        )}
      </Card>

      <Spacer height={16} />
      <Text variant="heading" color="text" style={styles.sectionTitle}>
        Timeline
      </Text>
      <Spacer height={8} />
      <FlatList
        data={ticket.timeline}
        keyExtractor={(_item: any, i: number) => String(i)}
        renderItem={({ item }: { item: any }) => (
          <View style={styles.timelineItem}>
            <View style={styles.timelineDot} />
            <View style={styles.timelineContent}>
              <Text variant="body" color="text" style={styles.timelineDesc}>
                {item.description}
              </Text>
              <Text variant="caption" color="textMuted">
                {item.performedByName} • {new Date(item.createdAt).toLocaleDateString()}
              </Text>
            </View>
          </View>
        )}
        contentContainerStyle={styles.listContent}
      />

      <Spacer height={20} />
      <View style={styles.actions}>
        <Button title="Chat with Technician" onPress={() => {}} />
        <Button title="Track Technician" variant="outline" onPress={() => {}} />
      </View>
    </View>
  );
}

const styles = {
  container: { flex: 1, padding: 16, backgroundColor: "#F8FAFC" },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 16,
    marginBottom: 16,
  },
  row: { flexDirection: "row", gap: 8, marginBottom: 12 },
  meta: { fontSize: 14, color: "#64748B", marginBottom: 4 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
  timelineItem: {
    flexDirection: "row",
    paddingVertical: 8,
    borderLeftWidth: 2,
    borderLeftColor: "#E2E8F0",
    paddingLeft: 12,
  },
  timelineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#4F46E5",
    marginTop: 4,
  },
  timelineContent: { flex: 1, marginLeft: 8 },
  timelineDesc: { fontSize: 14, color: "#0F172A", marginBottom: 2 },
  listContent: { paddingBottom: 24 },
  actions: { flexDirection: "row", gap: 12 },
} as const;
