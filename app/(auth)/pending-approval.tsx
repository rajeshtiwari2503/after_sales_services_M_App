/**
 * SaaS Techify Mobile — Pending approval screen.
 * Shown for service_center / technician roles with isAssigned === false.
 * Pull-to-refresh calls /api/auth/me (mocked in repository).
 */

import { useEffect, useState } from "react";
import { ActivityIndicator, View, StyleSheet } from "react-native";
import { useAuthStore } from "@/store/auth";
import { useAuthActions } from "@/features/auth/useAuthActions";
import { Button, Text, Spacer } from "@/components";
import i18n from "@/i18n";

export default function PendingApprovalScreen() {
  const { isPendingApproval } = useAuthStore();
  const { me: fetchMe } = useAuthActions();
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchMe();
    setRefreshing(false);
  };

  useEffect(() => {
    // no-op placeholder; refresh triggered manually
  }, []);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#4F46E5" style={styles.loading} />
      <Spacer height={20} />
      <Text variant="heading" color="text" style={styles.title}>
        {i18n.t("pending_approval")}
      </Text>
      <Spacer height={12} />
      <Text variant="body" color="textSecondary" style={styles.body}>
        {i18n.t("pending_approval_body")}
      </Text>
      <Spacer height={24} />
      <Button
        title={i18n.t("refresh_me")}
        onPress={handleRefresh}
        loading={refreshing}
        accessibilityLabel={i18n.t("refresh_me")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, alignItems: "center", justifyContent: "center" },
  loading: { marginBottom: 16 },
  title: { fontSize: 20, fontWeight: "bold", textAlign: "center" },
  body: { fontSize: 14, color: "#64748B", textAlign: "center", lineHeight: 20 },
});
