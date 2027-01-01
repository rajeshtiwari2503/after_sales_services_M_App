/**
 * SaaS Techify Mobile — Service Center Tickets screen.
 * GET /api/tickets (SC-scoped by token), PATCH /api/tickets/{id}/assign {technicianId, serviceCenterId}
 */

import { useState, useEffect } from "react";
import { View, FlatList, ActivityIndicator, RefreshControl, Alert, TextInput, TouchableOpacity } from "react-native";
import { Button, Chip, Text, Spacer } from "@/components";
import { theme } from "@/theme";
import { useScreenStyles } from "@/theme/screenStyles";
import i18n from "@/i18n";

interface Ticket {
  id: string;
  ticketNumber: string;
  title: string;
  status: string;
  priority: string;
  customerName: string;
  product: string;
  fault: string;
  technicianId?: string;
}

interface Technician {
  id: string;
  name: string;
  employeeId: string;
}

export default function ServiceCenterTicketsScreen() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [assigningTicketId, setAssigningTicketId] = useState<string | null>(null);
  const [assignTechId, setAssignTechId] = useState<string>("");
  const [assignModalVisible, setAssignModalVisible] = useState(false);
  const [selectedTicketForAssign, setSelectedTicketForAssign] = useState<Ticket | null>(null);
  const styles = useScreenStyles();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setTimeout(() => {
      setTickets([
        { id: "t1", ticketNumber: "TK-3001", title: "AC not cooling", status: "open", priority: "high", customerName: "Priya Singh", product: "Split AC 1.5T", fault: "Not cooling" },
        { id: "t2", ticketNumber: "TK-3002", title: "Water heater leaking", status: "open", priority: "medium", customerName: "Amit Kumar", product: "Water Heater 25L", fault: "Water leaking" },
      ]);
      setTechnicians([
        { id: "tech1", name: "Rahul Sharma", employeeId: "EMP-123456" },
        { id: "tech2", name: "Vikram Singh", employeeId: "EMP-789012" },
      ]);
      setLoading(false);
    }, 600);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const openAssignModal = (ticket: Ticket) => {
    setSelectedTicketForAssign(ticket);
    setAssignTechId("");
    setAssignModalVisible(true);
  };

  const closeAssignModal = () => {
    setAssignModalVisible(false);
    setSelectedTicketForAssign(null);
  };

  const assignTechnician = async () => {
    if (!selectedTicketForAssign || !assignTechId) return;
    setAssigningTicketId(selectedTicketForAssign.id);
    await new Promise((r) => setTimeout(r, 800));
    setAssigningTicketId(null);
    closeAssignModal();
    Alert.alert("Success", "Ticket assigned to technician");
    await loadData();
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
      <Text variant="heading" color="text" style={styles.title}>
        My Tickets
      </Text>
      <Spacer height={theme.spacing.md} />

      <FlatList<Ticket>
        data={tickets}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        renderItem={({ item }: { item: Ticket }) => (
          <View style={styles.card}>
            <View style={styles.ticketHeader}>
              <View>
                <Text variant="body" color={theme.colors.text} style={styles.ticketTitle}>
                  {item.ticketNumber} — {item.title}
                </Text>
                <Text variant="caption" color={theme.colors.textSecondary}>
                  {item.customerName} • {item.product}
                </Text>
              </View>
              <Chip color={statusColor[item.status] ?? "primary"}>{item.status}</Chip>
            </View>
            <Spacer height={theme.spacing.sm} />
            <Text variant="body" color={theme.colors.textSecondary} style={styles.meta}>
              {i18n.t("fault")}: {item.fault}
            </Text>
            {item.technicianId ? (
              <Text variant="body" color={theme.colors.textSecondary} style={styles.meta}>
                Technician assigned
              </Text>
            ) : (
              <Button title="Assign Technician" variant="outline" onPress={() => openAssignModal(item)} style={styles.assignButton} />
            )}
          </View>
        )}
        contentContainerStyle={styles.listContent}
      />

      {assignModalVisible && selectedTicketForAssign && (
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <Text variant="heading" color="text">
              Assign Technician
            </Text>
            <Spacer height={theme.spacing.md} />
            <Text variant="body" color={theme.colors.textSecondary}>
              {selectedTicketForAssign.ticketNumber} — {selectedTicketForAssign.title}
            </Text>
            <Spacer height={theme.spacing.md} />
            <Text variant="body" color={theme.colors.textSecondary} style={styles.label}>
              Select Technician
            </Text>
            <View style={styles.inputArea}>
              <TextInput
                value={assignTechId}
                onChangeText={setAssignTechId}
                placeholder="Select technician..."
                editable={false}
                style={styles.techInput}
              />
            </View>
            <View style={styles.techList}>
              {technicians.map((t) => (
                <TouchableOpacity
                  key={t.id}
                  style={[styles.techRow, assignTechId === t.id && styles.techRowSelected]}
                  onPress={() => setAssignTechId(t.id)}
                >
                  <View style={styles.techInfo}>
                    <Text variant="body" color={theme.colors.text}>{t.name}</Text>
                    <Text variant="caption" color={theme.colors.textMuted}>{t.employeeId}</Text>
                  </View>
                  {assignTechId === t.id && <Text variant="caption" color={theme.colors.primary}>✓</Text>}
                </TouchableOpacity>
              ))}
            </View>
            <Spacer height={theme.spacing.md} />
            <View style={styles.modalActions}>
              <Button title="Cancel" variant="outline" onPress={closeAssignModal} />
              <Button title="Assign" onPress={assignTechnician} loading={assigningTicketId === selectedTicketForAssign.id} style={styles.buttonFull} />
            </View>
          </View>
        </View>
      )}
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
  ticketHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  ticketTitle: { fontSize: theme.typography.fontSize.md, fontWeight: theme.typography.fontWeight.semibold, marginBottom: theme.spacing.xs },
  meta: { fontSize: theme.typography.fontSize.sm, color: theme.colors.textSecondary, marginBottom: theme.spacing.xs },
  assignButton: { alignSelf: "flex-start", marginTop: theme.spacing.sm },
  listContent: { paddingBottom: theme.spacing.xxl },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    width: "85%",
    maxWidth: 400,
    ...theme.shadow.md,
  },
  label: { fontSize: theme.typography.fontSize.sm, fontWeight: theme.typography.fontWeight.medium, color: theme.colors.textSecondary, marginBottom: theme.spacing.xs },
  inputArea: {
    borderWidth: 1,
    borderColor: theme.colors.slate_300,
    borderRadius: theme.radius.md,
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  techInput: { color: theme.colors.text, height: theme.layout.BUTTON_HEIGHT },
  techList: { maxHeight: 200 },
  modalActions: { flexDirection: "row", gap: theme.spacing.sm, marginTop: theme.spacing.md },
  techRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  techRowSelected: {
    backgroundColor: theme.colors.primaryLight,
  },
  techInfo: { flex: 1 },
  buttonFull: { marginTop: theme.spacing.md },
} as const;
