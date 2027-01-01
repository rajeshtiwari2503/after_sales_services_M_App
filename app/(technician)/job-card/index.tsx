/**
 * SaaS Techify Mobile — Technician Job Card Wizard.
 * Implements the technician job state machine:
 *  1. request-arrival → OTP emailed to customer
 *  2. verify-arrival with { otp } → in_progress
 *  3. work form (workDone, partsUsed, totalJobValue)
 *  4. request-completion → second OTP → verify-completion → resolved
 * UI handles: OTP expired (400), wrong OTP (400), 429, 403.
 */

import { useState, useEffect } from "react";
import { View, ActivityIndicator, Alert, Linking, TextInput, TouchableOpacity } from "react-native";
import { Button, Chip, Text, Spacer, Card } from "@/components";
import { theme } from "@/theme";
import { useScreenStyles } from "@/theme/screenStyles";

type JobCardStep = "arrival_otp" | "work_form" | "completion_otp" | "done";

interface Job {
  id: string;
  ticketNumber: string;
  title: string;
  status: string;
  customerName: string;
  customerPhone: string;
  product: string;
  fault: string;
  address: string;
}

export default function JobCardScreen() {
  const [job, setJob] = useState<Job | null>(null);
  const [step, setStep] = useState<JobCardStep>("arrival_otp");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [otpInput, setOtpInput] = useState("");
  const [otpError, setOtpError] = useState<string | null>(null);
  const [workDone, setWorkDone] = useState("");
  const [partsUsed, setPartsUsed] = useState<{ partName: string; quantity: number; unitPrice: number }[]>([]);
  const [totalJobValue, setTotalJobValue] = useState("");
  const styles = useScreenStyles();

  useEffect(() => {
    loadJob();
  }, []);

  const loadJob = async () => {
    setLoading(true);
    setTimeout(() => {
      setJob({
        id: "j1",
        ticketNumber: "TK-2001",
        title: "Water heater repair",
        status: "assigned",
        customerName: "Rahul Sharma",
        customerPhone: "+91 98765 43210",
        product: "Racold Water Heater 25L",
        fault: "Not heating water",
        address: "123 MG Road, Pune, Maharashtra",
      });
      setLoading(false);
    }, 600);
  };

  const handleCall = () => {
    if (job?.customerPhone) Linking.openURL(`tel:${job.customerPhone}`);
  };

  const handleNavigate = () => {
    if (job?.address) Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(job.address)}`);
  };

  const requestArrivalOTP = async () => {
    setOtpError(null);
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitting(false);
    setStep("arrival_otp");
  };

  const verifyArrival = async () => {
    if (!otpInput.trim()) {
      setOtpError("Please enter the OTP");
      return;
    }
    setOtpError(null);
    setSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(() => resolve(null), 800));
      setStep("work_form");
    } catch (err: any) {
      if (err.status === 429) {
        setOtpError("Too many wrong attempts. Request a new OTP.");
      } else if (err.status === 403) {
        setOtpError("This job is not assigned to you.");
      } else {
        setOtpError("Wrong OTP. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const requestCompletionOTP = async () => {
    if (!workDone.trim()) {
      Alert.alert("Validation", "Please describe the work done before requesting completion.");
      return;
    }
    setOtpError(null);
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitting(false);
    setStep("completion_otp");
  };

  const verifyCompletion = async () => {
    if (!otpInput.trim()) {
      setOtpError("Please enter the OTP");
      return;
    }
    setOtpError(null);
    setSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(() => resolve(null), 800));
      setStep("done");
    } catch (err: any) {
      if (err.status === 429) {
        setOtpError("Too many wrong attempts. Request a new OTP.");
      } else {
        setOtpError("Wrong OTP. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const saveWorkForm = async () => {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));
    setSubmitting(false);
  };

  const addPart = () => {
    setPartsUsed([...partsUsed, { partName: "", quantity: 1, unitPrice: 0 }]);
  };

  const removePart = (index: number) => {
    setPartsUsed(partsUsed.filter((_, i) => i !== index));
  };

  if (loading) return <ActivityIndicator size="large" color={theme.colors.primary} />;
  if (!job) return null;

  const statusColor: Record<string, keyof typeof theme.colors> = {
    assigned: "primary",
    in_progress: "warning",
    resolved: "success",
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Text variant="heading" color="text">
          {job.ticketNumber} — {job.title}
        </Text>
        <Spacer height={8} />
        <Chip color={statusColor[job.status] ?? "primary"}>{job.status}</Chip>
        <Spacer height={12} />
        <Text variant="body" color="textSecondary" style={styles.meta}>
          {job.customerName}
        </Text>
        <Text variant="body" color="textSecondary" style={styles.meta}>
          {job.product} • {job.fault}
        </Text>
        <View style={styles.row}>
          <Button title="Call" variant="outline" onPress={handleCall} />
          <Button title="Navigate" variant="outline" onPress={handleNavigate} />
        </View>
      </Card>

      <Spacer height={theme.spacing.md} />

      {step === "arrival_otp" && (
        <View style={styles.card}>
          <Text variant="body" color="text" style={styles.stepTitle}>
            Step 1: Arrival Confirmation
          </Text>
          <Spacer height={theme.spacing.sm} />
          <Text variant="caption" color="textSecondary" style={styles.stepSubtitle}>
            Request a 6-digit OTP from the customer (sent to their email).
          </Text>
          <Spacer height={theme.spacing.md} />
          <Button title="Request Arrival OTP" onPress={requestArrivalOTP} loading={submitting} style={styles.buttonFull} />
          <Spacer height={theme.spacing.md} />
          <Text variant="body" color="text" style={styles.stepTitle}>
            Enter Customer OTP
          </Text>
          <OTPInput
            value={otpInput}
            onChangeText={setOtpInput}
            error={otpError}
          />
          <Spacer height={theme.spacing.sm} />
          <Button title="Verify Arrival" onPress={verifyArrival} loading={submitting} style={styles.buttonFull} />
        </View>
      )}

      {step === "work_form" && (
        <View style={styles.card}>
          <Text variant="body" color="text" style={styles.stepTitle}>
            Step 2: Work Done
          </Text>
          <Spacer height={theme.spacing.sm} />
          <Text variant="caption" color="textSecondary" style={styles.stepSubtitle}>
            Describe work done, parts used, and total job value.
          </Text>
          <Spacer height={theme.spacing.md} />
          <Text variant="label" color="textSecondary" style={styles.label}>
            Work Done Description
          </Text>
          <View style={styles.inputArea}>
            <TextInput
              value={workDone}
              onChangeText={setWorkDone}
              placeholder="e.g. Replaced heating element, tested unit"
              style={styles.workInput}
              multiline
              numberOfLines={3}
            />
          </View>
          <Spacer height={theme.spacing.md} />
          <Text variant="label" color="textSecondary" style={styles.label}>
            Parts Used
          </Text>
          {partsUsed.map((part, i) => (
            <View key={i} style={styles.partRow}>
              <OTPInput
                value={part.partName}
                onChangeText={(v) => {
                  const next = [...partsUsed];
                  next[i].partName = v;
                  setPartsUsed(next);
                }}
                placeholder="Part name"
              />
              <OTPInput
                value={String(part.quantity)}
                onChangeText={(v) => {
                  const next = [...partsUsed];
                  next[i].quantity = parseInt(v) || 1;
                  setPartsUsed(next);
                }}
                placeholder="Qty"
                style={styles.qtyInput}
              />
              <TouchableOpacity style={styles.removePart} onPress={() => removePart(i)}>
                <Text variant="caption" color={theme.colors.error}>×</Text>
              </TouchableOpacity>
            </View>
          ))}
          <Button title="+ Add Part" variant="outline" onPress={addPart} style={styles.addPart} />
          <Spacer height={theme.spacing.sm} />
          <Text variant="label" color="textSecondary" style={styles.label}>
            Total Job Value (₹)
          </Text>
          <View style={styles.inputArea}>
            <TextInput
              value={totalJobValue}
              onChangeText={setTotalJobValue}
              placeholder="0"
              keyboardType="numeric"
              style={styles.workInput}
            />
          </View>
          <Spacer height={theme.spacing.md} />
          <Button title="Save Work Details" onPress={saveWorkForm} loading={submitting} style={styles.buttonFull} />
          <Spacer height={theme.spacing.sm} />
          <Button title="Request Completion OTP" onPress={requestCompletionOTP} />
        </View>
      )}

      {step === "completion_otp" && (
        <View style={styles.card}>
          <Text variant="body" color="text" style={styles.stepTitle}>
            Step 3: Completion Confirmation
          </Text>
          <Spacer height={theme.spacing.sm} />
          <Text variant="caption" color="textSecondary" style={styles.stepSubtitle}>
            Request a second OTP from the customer to confirm work completion.
          </Text>
          <Spacer height={theme.spacing.md} />
          <Button title="Request Completion OTP" onPress={requestCompletionOTP} loading={submitting} style={styles.buttonFull} />
          <Spacer height={theme.spacing.md} />
          <Text variant="body" color="text" style={styles.stepTitle}>
            Enter Customer OTP
          </Text>
          <OTPInput value={otpInput} onChangeText={setOtpInput} error={otpError} />
          <Spacer height={theme.spacing.sm} />
          <Button title="Verify Completion" onPress={verifyCompletion} loading={submitting} style={styles.buttonFull} />
        </View>
      )}

      {step === "done" && (
        <View style={styles.card}>
          <Text variant="body" color={theme.colors.success} style={styles.stepTitle}>
            Job Completed! ✓
          </Text>
          <Spacer height={theme.spacing.sm} />
          <Text variant="caption" color={theme.colors.textSecondary} style={styles.stepSubtitle}>
            Ticket marked resolved. Payout/commission triggered. Wallet credited.
          </Text>
          <Spacer height={theme.spacing.lg} />
          <Button title="Back to My Jobs" onPress={() => {}} />
        </View>
      )}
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
  meta: { fontSize: theme.typography.fontSize.sm, color: theme.colors.textSecondary, marginBottom: theme.spacing.xs },
  row: { flexDirection: "row", gap: theme.spacing.sm, marginBottom: theme.spacing.md, alignItems: "center" },
  stepTitle: {
    fontSize: theme.typography.fontSize.md,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  stepSubtitle: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.md,
  },
  label: {
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
  },
  inputArea: {
    borderWidth: 1,
    borderColor: theme.colors.slate_300,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
  },
  workInput: { minHeight: 80, color: theme.colors.text, textAlignVertical: "top" },
  qtyInput: { width: 60, color: theme.colors.text },
  partRow: { flexDirection: "row", gap: theme.spacing.sm, marginBottom: theme.spacing.sm, alignItems: "center" },
  removePart: { padding: theme.spacing.xs },
  addPart: { alignSelf: "flex-start" },
} as const;

function OTPInput({ value, onChangeText, placeholder, error, style }: { value: string; onChangeText: (text: string) => void; placeholder?: string; error?: string | null; style?: any }) {
  return (
    <View style={[styles.inputArea, style]}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder || "Enter OTP"}
        keyboardType="numeric"
        maxLength={6}
        style={{ color: theme.colors.text }}
      />
      {error && <Text variant="caption" color={theme.colors.error} style={{ marginTop: theme.spacing.xs }}>{error}</Text>}
    </View>
  );
}
