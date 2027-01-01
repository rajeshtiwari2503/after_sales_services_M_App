/**
 * SaaS Techify Mobile — Customer AMC screen.
 * GET /api/amc/public/plans?brand=, POST /api/amc/public/request, GET /api/amc/me
 */

import { useState, useEffect } from "react";
import { View, FlatList, ActivityIndicator, Alert } from "react-native";
import { Button, Chip, Text, Spacer } from "@/components";
import i18n from "@/i18n";

interface Plan {
  id: string;
  name: string;
  price: number;
  duration: string;
  coverage: string[];
}

interface Contract {
  id: string;
  planName: string;
  status: string;
  startDate: string;
  endDate: string;
}

export default function AMCScreen() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPlans();
  }, []);

  const loadPlans = async () => {
    setLoading(true);
    // Mock: GET /api/amc/public/plans?brand=techify
    setTimeout(() => {
      setPlans([
        { id: "p1", name: "Basic AMC", price: 999, duration: "1 year", coverage: ["Compressor", "Fan Motor"] },
        { id: "p2", name: "Premium AMC", price: 1999, duration: "1 year", coverage: ["All Parts", "Labor", "Gas Refill"] },
      ]);
      setContracts([
        { id: "c1", planName: "Basic AMC", status: "active", startDate: "01 Jan 2024", endDate: "31 Dec 2024" },
      ]);
      setLoading(false);
    }, 600);
  };

  const requestAMC = (plan: Plan) => {
    Alert.alert("AMC Request", `Request submitted for ${plan.name}`);
  };

  if (loading) return <ActivityIndicator size="large" color="#4F46E5" />;

  return (
    <View style={styles.container}>
      <Text variant="heading" color="text" style={styles.title}>
        {i18n.t("amc")}
      </Text>
      <Spacer height={16} />

      <Text variant="label" color="textSecondary" style={styles.label}>
        {i18n.t("plans")}
      </Text>
      <FlatList<Plan>
        data={plans}
        keyExtractor={(item: Plan) => item.id}
        renderItem={({ item }: { item: Plan }) => (
          <View style={styles.planCard}>
            <View>
              <Text variant="body" color="text" style={styles.planName}>
                {item.name}
              </Text>
              <Text variant="caption" color="textSecondary">
                {item.duration} • {item.coverage.join(", ")}
              </Text>
            </View>
            <Text variant="body" color="primary" style={styles.price}>
              ₹{item.price}
            </Text>
            <Button title="Request" onPress={() => requestAMC(item)} />
          </View>
        )}
        contentContainerStyle={styles.listContent}
      />

      <Spacer height={16} />
      <Text variant="heading" color="text" style={styles.sectionTitle}>
        {i18n.t("my_contracts")}
      </Text>
      <Spacer height={8} />
      <FlatList<Contract>
        data={contracts}
        keyExtractor={(item: Contract) => item.id}
        renderItem={({ item }: { item: Contract }) => (
          <View style={styles.contractRow}>
            <View>
              <Text variant="body" color="text">{item.planName}</Text>
              <Text variant="caption" color="textMuted">
                {item.startDate} — {item.endDate}
              </Text>
            </View>
            <Chip color="success">{item.status}</Chip>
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
  label: { fontSize: 13, fontWeight: "600", color: "#64748B", marginBottom: 6 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
  planCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  planName: { fontSize: 16, fontWeight: "600", marginBottom: 2 },
  price: { fontSize: 18, fontWeight: "bold", color: "#4F46E5" },
  contractRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  listContent: { paddingBottom: 24 },
} as const;
