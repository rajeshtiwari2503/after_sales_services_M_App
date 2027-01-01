/**
 * SaaS Techify Mobile — Service Center Wallet screen.
 * GET/PATCH /api/wallet, POST/GET /api/wallet/withdrawal
 */

import { useState, useEffect } from "react";
import { View, FlatList, ActivityIndicator, RefreshControl, Alert, TextInput, TouchableOpacity } from "react-native";
import { Button, Chip, Text, Spacer, Card } from "@/components";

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

  useEffect(() => {
    loadWallet();
  }, []);

  const loadWallet = async () => {
    setLoading(true);
    // Mock: GET /api/wallet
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
    // Mock: POST /api/wallet/withdrawal {amount, method}
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setShowWithdraw(false);
    setWithdrawAmount("");
    Alert.alert("Success", "Withdrawal request submitted. Will be processed in 2-3 business days.");
    await loadWallet();
  };

  if (loading) return <ActivityIndicator size="large" color="#4F46E5" />;
  if (!wallet) return null;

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
            <Spacer height={16} />
            <Text variant="body" color="textSecondary">
              Available Balance: ₹{wallet.balance.toLocaleString("en-IN")}
            </Text>
            <Spacer height={16} />
            <Text variant="label" color="textSecondary" style={styles.label}>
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
            <Spacer height={12} />
            <Text variant="label" color="textSecondary" style={styles.label}>
              Method
            </Text>
            <View style={styles.methodRow}>
              <MethodChip selected={withdrawMethod === "upi"} label="UPI" onPress={() => setWithdrawMethod("upi")} />
              <MethodChip selected={withdrawMethod === "bank"} label="Bank" onPress={() => setWithdrawMethod("bank")} />
            </View>
            <Spacer height={16} />
            <View style={styles.modalActions}>
              <Button title="Cancel" variant="outline" onPress={() => setShowWithdraw(false)} />
              <Button title="Request Withdrawal" onPress={requestWithdrawal} loading={loading} />
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

function renderWalletContent(wallet: Wallet, transactions: Transaction[], withdrawals: WithdrawalRequest[]) {
  return (
    <View style={styles.walletContainer}>
      <Card style={styles.card}>
        <Text variant="body" color="textSecondary" style={styles.sectionTitle}>
          Wallet Balance
        </Text>
        <Text variant="heading" color="primary" style={styles.balance}>
          ₹{wallet.balance.toLocaleString("en-IN")}
        </Text>
        <View style={styles.balanceRow}>
          <StatItem label="Total Earned" value={`₹${wallet.totalEarned.toLocaleString("en-IN")}`} />
          <StatItem label="Total Withdrawn" value={`₹${wallet.totalWithdrawn.toLocaleString("en-IN")}`} />
          <StatItem label="Pending" value={`₹${wallet.pendingAmount.toLocaleString("en-IN")}`} />
        </View>
        <Spacer height={16} />
        <Text variant="body" color="textSecondary">
          {wallet.bankDetails ? `Bank: ${wallet.bankDetails}` : "No bank details added"}
        </Text>
        <Text variant="body" color="textSecondary">
          {wallet.upiId ? `UPI: ${wallet.upiId}` : "No UPI ID added"}
        </Text>
        <Spacer height={12} />
        <Button title="Update Bank / UPI Details" onPress={() => Alert.alert("Coming soon", "Bank/UPI details update screen")} />
        <Spacer height={8} />
        <Button title="Request Withdrawal" onPress={() => {}} />
      </Card>

      <Spacer height={16} />
      <Text variant="heading" color="text" style={styles.sectionTitle}>
        Recent Transactions
      </Text>
      <Spacer height={8} />
      <FlatList
        data={transactions}
        keyExtractor={(item: Transaction) => item.createdAt}
        renderItem={({ item }: { item: Transaction }) => (
          <View style={styles.txnRow}>
            <View>
              <Text variant="body" color="text">{item.description}</Text>
              <Text variant="caption" color="textMuted">
                {new Date(item.createdAt).toLocaleDateString()}
              </Text>
            </View>
            <Text variant="body" color={item.type === "credit" ? "success" : "error"}>
              {item.type === "credit" ? "+" : "-"}₹{item.amount.toLocaleString("en-IN")}
            </Text>
          </View>
        )}
        contentContainerStyle={styles.listContent}
      />

      <Spacer height={16} />
      <Text variant="heading" color="text" style={styles.sectionTitle}>
        Withdrawal Requests
      </Text>
      <Spacer height={8} />
      <FlatList
        data={withdrawals}
        keyExtractor={(item: WithdrawalRequest) => item._id}
        renderItem={({ item }: { item: WithdrawalRequest }) => (
          <View style={styles.withdrawRow}>
            <View>
              <Text variant="body" color="text">
                Withdrawal ₹{item.amount.toLocaleString("en-IN")}
              </Text>
              <Text variant="caption" color="textMuted">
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
  container: { flex: 1, padding: 16, backgroundColor: "#F8FAFC" },
  listContent: { paddingBottom: 24 },
  walletContainer: { flex: 1 },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 16,
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
  balance: { fontSize: 32, fontWeight: "bold" },
  balanceRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 12 },
  txnRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  withdrawRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  statusChip: { fontSize: 11, paddingHorizontal: 6, paddingVertical: 2 },
  label: { fontSize: 13, fontWeight: "600", color: "#64748B", marginBottom: 6 },
  inputArea: { borderWidth: 1, borderColor: "#E2E8F0", borderRadius: 10, paddingHorizontal: 12, marginBottom: 12 },
  amountInput: { color: "#0F172A", height: 44 },
  methodRow: { flexDirection: "row", gap: 8, marginBottom: 12 },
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
  modalActions: { flexDirection: "row", gap: 12, marginTop: 16 },
} as const;

type StatItemProps = { label: string; value: string };
function StatItem({ label, value }: StatItemProps) {
  return (
    <View style={statStyles.statItem}>
      <Text variant="caption" color="textMuted">{label}</Text>
      <Text variant="body" color="text" style={statStyles.statValue}>{value}</Text>
    </View>
  );
}

const statStyles = {
  statItem: { alignItems: "center", minWidth: 90 },
  statValue: { fontSize: 16, fontWeight: "bold", marginTop: 4 },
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
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginRight: 8,
    backgroundColor: "#FFFFFF",
  },
  methodChipSelected: {
    backgroundColor: "#4F46E5",
    borderColor: "#4F46E5",
  },
};
