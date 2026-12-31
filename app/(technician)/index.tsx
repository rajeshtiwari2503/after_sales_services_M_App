/**
 * SaaS Techify Mobile — Technician My Jobs screen.
 * GET /api/technicians/jobs (paginated), claim via POST /api/tickets/[id]/claim.
 */

import { useEffect, useState } from "react";
import { View, FlatList, ActivityIndicator, RefreshControl } from "react-native";
import { Button, Chip } from "@/components";

interface Job {
  id: string;
  ticketNumber: string;
  title: string;
  status: string;
  priority: string;
  customerName: string;
  createdAt: string;
}

type ColorKey = keyof typeof import("@/theme").theme.colors;

export default function MyJobsScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    setLoading(true);
    setTimeout(() => {
      setJobs([
        { id: "j1", ticketNumber: "TK-2001", title: "Water heater repair", status: "assigned", priority: "high", customerName: "Rahul Sharma", createdAt: new Date().toISOString() },
        { id: "j2", ticketNumber: "TK-2002", title: "AC installation", status: "open", priority: "medium", customerName: "Priya Singh", createdAt: new Date().toISOString() },
      ]);
      setLoading(false);
    }, 600);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadJobs();
    setRefreshing(false);
  };

  const statusColor: Record<string, ColorKey> = {
    open: "primary",
    assigned: "warning",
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
      <FlatList<Job>
        data={jobs}
        keyExtractor={(item: Job) => item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        renderItem={(info: any) => {
          const item = info.item as Job;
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
              <Button
                title={item.status === "open" ? "Claim Job" : "Job Card"}
                variant={item.status === "open" ? "outline" : "primary"}
                onPress={() => {}}
              />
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
