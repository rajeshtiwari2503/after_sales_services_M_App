/**
 * SaaS Techify Mobile — Customer Ticket Detail screen.
 * GET /api/tickets/{id}, GET /api/tickets/{id}/timeline
 * Chat link, track technician, feedback after resolve.
 */

import { useState, useEffect } from "react";
import { View, FlatList, ActivityIndicator } from "react-native";
import { Button, Chip, Text, Spacer, Card } from "@/components";
import { theme } from "@/theme";
import { useScreenStyles } from "@/theme/screenStyles";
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

export default function TicketDetailScreen() {
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [loading, setLoading] = useState(true);
  const styles = useScreenStyles();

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

  const statusColor: Record<string, keyof typeof theme.colors> = {
    open: "primary",
    in_progress: "warning",
    resolved: "success",
    closed: "slate_700",
    cancelled: "error",
  };

  if (loading) return <ActivityIndicator size="large" color={theme.colors.primary} />;
  if (!ticket) return null;

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Text variant="heading" color="text">
          {ticket.ticketNumber} — {ticket.title}
        </Text>
        <Spacer height={theme.spacing.sm} />
        <View style={styles.row}>
          <Chip color={statusColor[ticket.status] ?? "primary"}>{ticket.status}</Chip>
          <Chip color={ticket.priority === "critical" ? "error" : ticket.priority === "high" ? "warning" : ticket.priority === "medium" ? "primary" : "success"}>
            {ticket.priority}
          </Chip>
        </View>
        <Spacer height={theme.spacing.md} />
        <Text variant="body" color={theme.colors.textSecondary} style={styles.meta}>
          {i18n.t("category")}: {ticket.category}
        </Text>
        <Text variant="body" color={theme.colors.textSecondary} style={styles.meta}>
          {i18n.t("product")}: {ticket.product}
        </Text>
        <Text variant="body" color={theme.colors.textSecondary} style={styles.meta}>
          {i18n.t("fault")}: {ticket.fault}
        </Text>
        {ticket.technicianName && (
          <Text variant="body" color={theme.colors.textSecondary} style={styles.meta}>
            Technician: {ticket.technicianName}
          </Text>
        )}
      </Card>

      <Spacer height={theme.spacing.md} />
      <Text variant="heading" color="text" style={styles.sectionTitle}>
        Timeline
      </Text>
      <Spacer height={theme.spacing.sm} />
      <FlatList
        data={ticket.timeline}
        keyExtractor={(_: any, i: number) => String(i)}
        renderItem={({ item }: { item: any }) => (
          <View style={styles.timelineItem}>
            <View style={styles.timelineDot} />
            <View style={styles.timelineContent}>
              <Text variant="body" color={theme.colors.text} style={styles.timelineDesc}>
                {item.description}
              </Text>
              <Text variant="caption" color={theme.colors.textMuted}>
                {item.performedByName} • {new Date(item.createdAt).toLocaleDateString()}
              </Text>
            </View>
          </View>
        )}
        contentContainerStyle={styles.listContent}
      />

      <Spacer height={theme.spacing.md} />
      <View style={styles.actions}>
        <Button title="Chat with Technician" onPress={() => {}} />
        <Button title="Track Technician" variant="outline" onPress={() => {}} />
      </View>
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
  meta: { fontSize: theme.typography.fontSize.sm, color: theme.colors.textSecondary, marginBottom: theme.spacing.xs },
  sectionTitle: { fontSize: theme.typography.fontSize.lg, fontWeight: theme.typography.fontWeight.semibold, color: theme.colors.text, marginBottom: theme.spacing.md },
  timelineItem: {
    flexDirection: "row",
    paddingVertical: theme.spacing.sm,
    borderLeftWidth: 2,
    borderLeftColor: theme.colors.border,
    paddingLeft: theme.spacing.md,
  },
  timelineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.primary,
    marginTop: theme.spacing.xs,
  },
  timelineContent: { flex: 1, marginLeft: theme.spacing.sm },
  timelineDesc: { fontSize: theme.typography.fontSize.md, color: theme.colors.text, marginBottom: theme.spacing.xs },
  listContent: { paddingBottom: theme.spacing.xxl },
  actions: { flexDirection: "row", gap: theme.spacing.sm },
} as const;
