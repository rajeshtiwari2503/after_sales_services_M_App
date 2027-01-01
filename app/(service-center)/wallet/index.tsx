/**
 * SaaS Techify Mobile — Service Center Wallet screen.
 * GET/PATCH /api/wallet, POST/GET /api/wallet/withdrawal
 */

import { useState, useEffect } from "react";
import { View, FlatList, ActivityIndicator, RefreshControl, Alert, TextInput, TouchableOpacity } from "react-native";
import { Button, Chip, Text, Spacer, Card } from "@/components";
import { theme } from "@/theme";
import { useScreenStyles } from "@/theme/screenStyles";

interface Wallet {
  balance: number;
  totalEarned: number;
  totalWithdrawn: number;
  pendingAmount: number;
  ticketRate: number;
  bankDetails?: string;
  upiId?: string;
  isActive: boolean;
  pendingWithdrawals: number;
}

interface Transaction {
  type: string;
  amount: number;
  description: string;
  createdAt: string;
  balanceAfter: number;
}

interface WithdrawalRequest {
  _id: string;
  amount: number;
  method: string;
  status: string;
  requestedAt: string;
}

export default function SCWalletScreen() {
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [withdrawals, setWithdrawals] = useState<WithdrawalRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [withdrawMethod, setWithdrawMethod] = useState<"upi" | "bank">("upi");
  const [showWithdraw, setShowWithdraw] = useState(false);
  const styles = useScreenStyles();

  useEffect(() => {
    loadWallet();
  }, []);

  const loadWallet = async () => {
    setLoading(true);
    setTimeout(() => {
      setWallet({
        balance: 24500,
        totalEarned: 48000,
        totalWithdrawn: 20000,
        pendingAmount: 3500,
        ticketRate: 500,
        bankDetails: "HDFC Bank •••• 1234",
        upiId: "rahul@upi",
        isActive: true,
        pendingWithdrawals: 1,
      });
      setTransactions([
        { type: "credit", amount: 1500, description: "Ticket TK-3001 completed", createdAt: new Date(Date.now() - 86400000).toISOString(), balanceAfter: 24500 },
        { type: "credit", amount: 800, description: "Ticket TK-3002 completed", createdAt: new Date(Date.now() - 172800000).toISOString(), balanceAfter: 23000 },
        { type: "debit", amount: 2000, description: "Withdrawal to UPI", createdAt: new Date(Date.now() - 259200000).toISOString(), balanceAfter: 22200 },
      ]);
      setWithdrawals([
        { _id: "w1", amount: 5000, method: "upi", status: "pending", requestedAt: new Date(Date.now() - 43200000).toISOString() },
      ]);
      setLoading(false);
    }, 600);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadWallet();
    setRefreshing(false);
  };

  const requestWithdrawal = async () => {
    const amt = parseFloat(withdrawAmount);
    if (!amt || amt < 100) {
      Alert.alert("Error", "Minimum withdrawal amount is ₹100");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setShowWithdraw(false);
    setWithdrawAmount("");
    Alert.alert("Success", "Withdrawal request submitted. Will be processed in 2-3 business days.");
    await loadWallet();
  };

  if (loading) return <ActivityIndicator size="large" color={theme.colors.primary} />;
  if (!wallet) return null;

  const totalEarnings = transactions.reduce((sum, t) => t.type === "credit" ? sum + t.amount : sum, 0);

  return (
    <View style={styles.container}>
      <FlatList
        data={[{}]}
        keyExtractor={(_: unknown, i: number) => String(i)}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        renderItem={() => renderWalletContent(wallet, transactions, withdrawals)}
        contentContainerStyle={styles.listContent}
      />

      {showWithdraw && (
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <Text variant="heading" color="text">
              Withdrawal Request
            </Text>
            <Spacer height={theme.spacing.md} />
            <Text variant="body" color={theme.colors.textSecondary}>
              Available Balance: ₹{wallet.balance.toLocaleString("en-IN")}
            </Text>
            <Spacer height={theme.spacing.md} />
            <Text variant="body" color={theme.colors.textSecondary} style={styles.label}>
              Amount (₹)
            </Text>
            <View style={styles.inputArea}>
              <TextInput
                value={withdrawAmount}
                onChangeText={setWithdrawAmount}
                placeholder="0"
                keyboardType="numeric"
                style={styles.amountInput}
              />
            </View>
            <Spacer height={theme.spacing.md} />
            <Text variant="body" color={theme.colors.textSecondary} style={styles.label}>
              Method
            </Text>
            <View style={styles.methodRow}>
              <MethodChip selected={withdrawMethod === "upi"} label="UPI" onPress={() => setWithdrawMethod("upi")} />
              <MethodChip selected={withdrawMethod === "bank"} label="Bank" onPress={() => setWithdrawMethod("bank")} />
            </View>
            <Spacer height={theme.spacing.md} />
            <View style={styles.modalActions}>
              <Button title="Cancel" variant="outline" onPress={() => setShowWithdraw(false)} />
              <Button title="Request Withdrawal" onPress={requestWithdrawal} loading={loading} style={styles.buttonFull} />
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

function renderWalletContent(wallet: Wallet, transactions: Transaction[], withdrawals: WithdrawalRequest[], styles: any) {
  return (
    <View style={styles.walletContainer}>
      <Card style={styles.card}>
        <Text variant="body" color={theme.colors.textSecondary} style={styles.sectionTitle}>
          Wallet Balance
        </Text>
        <Text variant="heading" color={theme.colors.primary} style={styles.balance}>
          ₹{wallet.balance.toLocaleString("en-IN")}
        </Text>
        <View style={styles.balanceRow}>
          <StatItem label="Total Earned" value={`₹${wallet.totalEarned.toLocaleString("en-IN")}`} />
          <StatItem label="Total Withdrawn" value={`₹${wallet.totalWithdrawn.toLocaleString("en-IN")}`} />
          <StatItem label="Pending" value={`₹${wallet.pendingAmount.toLocaleString("en-IN")}`} />
        </View>
        <Spacer height={theme.spacing.md} />
        <Text variant="body" color={theme.colors.textSecondary}>
          {wallet.bankDetails ? `Bank: ${wallet.bankDetails}` : "No bank details added"}
        </Text>
        <Text variant="body" color={theme.colors.textSecondary}>
          {wallet.upiId ? `UPI: ${wallet.upiId}` : "No UPI ID added"}
        </Text>
        <Spacer height={theme.spacing.md} />
        <Button title="Update Bank / UPI Details" onPress={() => Alert.alert("Coming soon", "Bank/UPI details update screen")} />
        <Spacer height={theme.spacing.sm} />
        <Button title="Request Withdrawal" onPress={() => {}} />
      </Card>

      <Spacer height={theme.spacing.md} />
      <Text variant="heading" color="text" style={styles.sectionTitle}>
        Recent Transactions
      </Text>
      <Spacer height={theme.spacing.sm} />
      <FlatList
        data={transactions}
        keyExtractor={(item) => item.createdAt}
        renderItem={({ item }: { item: Transaction }) => (
          <View style={styles.txnRow}>
            <View>
              <Text variant="body" color={theme.colors.text}>{item.description}</Text>
              <Text variant="caption" color={theme.colors.textMuted}>
                {new Date(item.createdAt).toLocaleDateString()}
              </Text>
            </View>
            <Text variant="body" color={item.type === "credit" ? theme.colors.success : theme.colors.error}>
              {item.type === "credit" ? "+" : "-"}₹{item.amount.toLocaleString("en-IN")}
            </Text>
          </View>
        )}
        contentContainerStyle={styles.listContent}
      />

      <Spacer height={theme.spacing.md} />
      <Text variant="heading" color="text" style={styles.sectionTitle}>
        Withdrawal Requests
      </Text>
      <Spacer height={theme.spacing.sm} />
      <FlatList
        data={withdrawals}
        keyExtractor={(item) => item._id}
        renderItem={({ item }: { item: WithdrawalRequest }) => (
          <View style={styles.withdrawRow}>
            <View>
              <Text variant="body" color={theme.colors.text}>
                Withdrawal ₹{item.amount.toLocaleString("en-IN")}
              </Text>
              <Text variant="caption" color={theme.colors.textMuted}>
                {item.method.toUpperCase()} • {new Date(item.requestedAt).toLocaleDateString()}
              </Text>
            </View>
            <Chip color={item.status === "pending" ? "warning" : item.status === "approved" ? "success" : "error"} style={styles.statusChip}>
              {item.status}
            </Chip>
          </View>
        )}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = {
  container: { flex: 1, padding: theme.spacing.lg, backgroundColor: theme.colors.background },
  listContent: { paddingBottom: theme.spacing.xxl },
  walletContainer: { flex: 1 },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    ...theme.shadow.sm,
  },
  sectionTitle: { fontSize: theme.typography.fontSize.lg, fontWeight: theme.typography.fontWeight.semibold, color: theme.colors.text, marginBottom: theme.spacing.md },
  balance: { fontSize: theme.typography.fontSize.xxxl, fontWeight: theme.typography.fontWeight.bold },
  balanceRow: { flexDirection: "row", justifyContent: "space-between", marginTop: theme.spacing.md },
  txnRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  withdrawRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  statusChip: { fontSize: theme.typography.fontSize.xs, paddingHorizontal: theme.spacing.sm, paddingVertical: theme.spacing.xs },
  label: { fontSize: theme.typography.fontSize.sm, fontWeight: theme.typography.fontWeight.medium, color: theme.colors.textSecondary, marginBottom: theme.spacing.xs },
  inputArea: {
    borderWidth: 1,
    borderColor: theme.colors.slate_300,
    borderRadius: theme.radius.md,
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  amountInput: { color: theme.colors.text, height: theme.layout.BUTTON_HEIGHT },
  methodRow: { flexDirection: "row", gap: theme.spacing.sm, marginBottom: theme.spacing.md },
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
  modalActions: { flexDirection: "row", gap: theme.spacing.sm, marginTop: theme.spacing.md },
} as const;

type StatItemProps = { label: string; value: string };
function StatItem({ label, value }: StatItemProps) {
  return (
    <View style={statStyles.statItem}>
      <Text variant="caption" color={theme.colors.textMuted}>{label}</Text>
      <Text variant="body" color={theme.colors.text} style={statStyles.statValue}>{value}</Text>
    </View>
  );
}

const statStyles = {
  statItem: { alignItems: "center", minWidth: 90 },
  statValue: { fontSize: theme.typography.fontSize.md, fontWeight: theme.typography.fontWeight.bold, marginTop: theme.spacing.xs },
};

type MethodChipProps = { selected: boolean; label: string; onPress: () => void };
function MethodChip({ selected, label, onPress }: MethodChipProps) {
  return (
    <TouchableOpacity style={[methodStyles.methodChip, selected && methodStyles.methodChipSelected]} onPress={onPress}>
      <Text variant="body" color={selected ? "inverse" : "text"}>{label}</Text>
    </TouchableOpacity>
  );
}

const methodStyles = {
  methodChip: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginRight: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
  },
  methodChipSelected: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
} as const;
