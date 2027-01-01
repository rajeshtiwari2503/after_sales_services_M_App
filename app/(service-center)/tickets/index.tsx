/**
 * SaaS Techify Mobile — Service Center Tickets screen.
 * GET /api/tickets (SC-scoped by token), PATCH /api/tickets/{id}/assign {technicianId, serviceCenterId}
 */

import { useState, useEffect } from "react";
import { View, FlatList, ActivityIndicator, RefreshControl, Alert, TextInput, TouchableOpacity } from "react-native";
import { Button, Chip, Text, Spacer } from "@/components";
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
  serviceCenterId?: string;
  technicianId?: string;
  createdAt: string;
}

interface Technician {
  id: string;
  name: string;
  employeeId: string;
}

type ColorKey = keyof typeof import("@/theme").theme.colors;

export default function ServiceCenterTicketsScreen() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [assigningTicketId, setAssigningTicketId] = useState<string | null>(null);
  const [assignTechId, setAssignTechId] = useState<string>("");
  const [assignModalVisible, setAssignModalVisible] = useState(false);
  const [selectedTicketForAssign, setSelectedTicketForAssign] = useState<Ticket | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    // Mock: GET /api/tickets (SC-scoped)
    setTimeout(() => {
      setTickets([
        {
          id: "t1",
          ticketNumber: "TK-3001",
          title: "AC not cooling",
          status: "open",
          priority: "high",
          customerName: "Priya Singh",
          product: "Split AC 1.5T",
          fault: "Not cooling",
          createdAt: new Date().toISOString(),
        },
        {
          id: "t2",
          ticketNumber: "TK-3002",
          title: "Water heater leaking",
          status: "open",
          priority: "medium",
          customerName: "Amit Kumar",
          product: "Water Heater 25L",
          fault: "Water leaking",
          createdAt: new Date().toISOString(),
        },
      ]);
      // Mock technicians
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
    // Mock: PATCH /api/tickets/{id}/assign {technicianId, serviceCenterId}
    setAssigningTicketId(selectedTicketForAssign.id);
    await new Promise((r) => setTimeout(r, 800));
    setAssigningTicketId(null);
    closeAssignModal();
    Alert.alert("Success", "Ticket assigned to technician");
    await loadData();
  };

  const statusColor: Record<string, ColorKey> = {
    open: "primary",
    in_progress: "warning",
    resolved: "success",
    closed: "slate_700",
    cancelled: "error",
  };

  if (loading) return <ActivityIndicator size="large" color="#4F46E5" />;

  return (
    <View style={styles.container}>
      <Text variant="heading" color="text" style={styles.title}>
        {i18n.t("my_tickets")}
      </Text>
      <Spacer height={16} />
      <FlatList<Ticket>
        data={tickets}
        keyExtractor={(item: Ticket) => item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        renderItem={({ item }: { item: Ticket }) => (
          <View style={styles.card}>
            <View style={styles.ticketHeader}>
              <View>
                <Text variant="body" color="text" style={styles.ticketTitle}>
                  {item.ticketNumber} — {item.title}
                </Text>
                <Text variant="caption" color="textSecondary">
                  {item.customerName} • {item.product}
                </Text>
              </View>
              <Chip color={statusColor[item.status] ?? "primary"}>{item.status}</Chip>
            </View>
            <Spacer height={8} />
            <Text variant="body" color="textSecondary" style={styles.meta}>
              {i18n.t("fault")}: {item.fault}
            </Text>
            {item.technicianId ? (
              <Text variant="body" color="textSecondary" style={styles.meta}>
                Technician assigned
              </Text>
            ) : (
              <Button
                title="Assign Technician"
                variant="outline"
                onPress={() => openAssignModal(item)}
                style={styles.assignButton}
              />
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
            <Spacer height={16} />
            <Text variant="body" color="textSecondary">
              {selectedTicketForAssign.ticketNumber} — {selectedTicketForAssign.title}
            </Text>
            <Spacer height={16} />
            <Text variant="label" color="textSecondary" style={styles.label}>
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
                  style={[
                    styles.techRow,
                    assignTechId === t.id && styles.techRowSelected,
                  ]}
                  onPress={() => setAssignTechId(t.id)}
                >
                  <View style={styles.techInfo}>
                    <Text variant="body" color="text">{t.name}</Text>
                    <Text variant="caption" color="textMuted">{t.employeeId}</Text>
                  </View>
                  {assignTechId === t.id && <Text variant="caption" color="primary">✓</Text>}
                </TouchableOpacity>
              ))}
            </View>
            <Spacer height={16} />
            <View style={styles.modalActions}>
              <Button
                title="Cancel"
                variant="outline"
                onPress={closeAssignModal}
              />
              <Button
                title="Assign"
                onPress={assignTechnician}
                loading={assigningTicketId === selectedTicketForAssign.id}
              />
            </View>
          </View>
        </View>
      )}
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
  ticketHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  ticketTitle: { fontSize: 16, fontWeight: "600", marginBottom: 4 },
  meta: { fontSize: 13, color: "#64748B", marginBottom: 4 },
  assignButton: { alignSelf: "flex-start", marginTop: 8 },
  listContent: { paddingBottom: 24 },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    width: "85%",
    maxWidth: 400,
  },
  label: { fontSize: 13, fontWeight: "600", color: "#64748B", marginBottom: 6 },
  inputArea: { borderWidth: 1, borderColor: "#E2E8F0", borderRadius: 10, paddingHorizontal: 12, marginBottom: 12 },
  techInput: { color: "#0F172A", height: 44 },
  techList: { maxHeight: 200 },
  modalActions: { flexDirection: "row", gap: 12, marginTop: 16 },
  techRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  techRowSelected: {
    backgroundColor: "#E0E7FF",
  },
  techInfo: {
    flex: 1,
  },
} as const;
