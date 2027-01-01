/**
 * SaaS Techify Mobile — Customer AMC screen.
 * GET /api/amc/public/plans?brand=, POST /api/amc/public/request, GET /api/amc/me
 */

import { useState, useEffect } from "react";
import { View, FlatList, ActivityIndicator, Alert } from "react-native";
import { Button, Chip, Text, Spacer } from "@/components";
import { theme } from "@/theme";
import { useScreenStyles } from "@/theme/screenStyles";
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
  const styles = useScreenStyles();

  useEffect(() => {
    loadPlans();
  }, []);

  const loadPlans = async () => {
    setLoading(true);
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

  if (loading) return <ActivityIndicator size="large" color={theme.colors.primary} />;

  return (
    <View style={styles.container}>
      <Text variant="heading" color="text" style={styles.title}>
        {i18n.t("amc")}
      </Text>
      <Spacer height={theme.spacing.md} />

      <Text variant="body" color={theme.colors.textSecondary} style={styles.label}>
        {i18n.t("plans")}
      </Text>
      <FlatList<Plan>
        data={plans}
        keyExtractor={(item: Plan) => item.id}
        renderItem={({ item }: { item: Plan }) => (
          <View style={styles.planCard}>
            <View>
              <Text variant="body" color={theme.colors.text} style={styles.planName}>
                {item.name}
              </Text>
              <Text variant="caption" color={theme.colors.textSecondary}>
                {item.duration} • {item.coverage.join(", ")}
              </Text>
            </View>
            <Text variant="body" color={theme.colors.primary} style={styles.price}>
              ₹{item.price}
            </Text>
            <Button title="Request" onPress={() => requestAMC(item)} />
          </View>
        )}
        contentContainerStyle={styles.listContent}
      />

      <Spacer height={theme.spacing.md} />
      <Text variant="heading" color="text" style={styles.sectionTitle}>
        {i18n.t("my_contracts")}
      </Text>
      <Spacer height={theme.spacing.sm} />
      <FlatList<Contract>
        data={contracts}
        keyExtractor={(item: Contract) => item.id}
        renderItem={({ item }: { item: Contract }) => (
          <View style={styles.contractRow}>
            <View>
              <Text variant="body" color={theme.colors.text}>{item.planName}</Text>
              <Text variant="caption" color={theme.colors.textMuted}>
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
  container: { flex: 1, padding: theme.spacing.lg, backgroundColor: theme.colors.background },
  title: { fontSize: theme.typography.fontSize.lg, fontWeight: theme.typography.fontWeight.bold, marginBottom: theme.spacing.md },
  label: { fontSize: theme.typography.fontSize.sm, fontWeight: theme.typography.fontWeight.medium, color: theme.colors.textSecondary, marginBottom: theme.spacing.xs },
  sectionTitle: { fontSize: theme.typography.fontSize.lg, fontWeight: theme.typography.fontWeight.semibold, color: theme.colors.text, marginBottom: theme.spacing.md },
  planCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    ...theme.shadow.sm,
  },
  planName: { fontSize: theme.typography.fontSize.md, fontWeight: theme.typography.fontWeight.semibold, marginBottom: theme.spacing.xs },
  price: { fontSize: theme.typography.fontSize.xl, fontWeight: theme.typography.fontWeight.bold, color: theme.colors.primary },
  contractRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  listContent: { paddingBottom: theme.spacing.xxl },
} as const;
