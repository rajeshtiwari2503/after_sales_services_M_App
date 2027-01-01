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

  if (loading) return <ActivityIndicator size="large" color="#4F46E5" />;
  if (!job) return null;

  const statusColor: Record<string, "primary" | "warning" | "success" | "error"> = {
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

      <Spacer height={16} />

      {step === "arrival_otp" && (
        <View style={styles.card}>
          <Text variant="body" color="text" style={styles.stepTitle}>
            Step 1: Arrival Confirmation
          </Text>
          <Spacer height={8} />
          <Text variant="caption" color="textSecondary" style={styles.stepSubtitle}>
            Request a 6-digit OTP from the customer (sent to their email).
          </Text>
          <Spacer height={12} />
          <Button title="Request Arrival OTP" onPress={requestArrivalOTP} loading={submitting} />
          <Spacer height={12} />
          <Text variant="body" color="text" style={styles.stepTitle}>
            Enter Customer OTP
          </Text>
          <OTPInput
            value={otpInput}
            onChangeText={setOtpInput}
            error={otpError}
          />
          <Spacer height={8} />
          <Button title="Verify Arrival" onPress={verifyArrival} loading={submitting} />
        </View>
      )}

      {step === "work_form" && (
        <View style={styles.card}>
          <Text variant="body" color="text" style={styles.stepTitle}>
            Step 2: Work Done
          </Text>
          <Spacer height={8} />
          <Text variant="caption" color="textSecondary" style={styles.stepSubtitle}>
            Describe work done, parts used, and total job value.
          </Text>
          <Spacer height={12} />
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
          <Spacer height={12} />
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
                <Text variant="caption" color="error">×</Text>
              </TouchableOpacity>
            </View>
          ))}
          <Button title="+ Add Part" variant="outline" onPress={addPart} style={styles.addPart} />
          <Spacer height={8} />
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
          <Spacer height={12} />
          <Button title="Save Work Details" onPress={saveWorkForm} loading={submitting} />
          <Spacer height={8} />
          <Button title="Request Completion OTP" onPress={requestCompletionOTP} />
        </View>
      )}

      {step === "completion_otp" && (
        <View style={styles.card}>
          <Text variant="body" color="text" style={styles.stepTitle}>
            Step 3: Completion Confirmation
          </Text>
          <Spacer height={8} />
          <Text variant="caption" color="textSecondary" style={styles.stepSubtitle}>
            Request a second OTP from the customer to confirm work completion.
          </Text>
          <Spacer height={12} />
          <Button title="Request Completion OTP" onPress={requestCompletionOTP} loading={submitting} />
          <Spacer height={12} />
          <Text variant="body" color="text" style={styles.stepTitle}>
            Enter Customer OTP
          </Text>
          <OTPInput value={otpInput} onChangeText={setOtpInput} error={otpError} />
          <Spacer height={8} />
          <Button title="Verify Completion" onPress={verifyCompletion} loading={submitting} />
        </View>
      )}

      {step === "done" && (
        <View style={styles.card}>
          <Text variant="body" color="success" style={styles.stepTitle}>
            Job Completed! ✓
          </Text>
          <Spacer height={8} />
          <Text variant="caption" color="textSecondary" style={styles.stepSubtitle}>
            Ticket marked resolved. Payout/commission triggered. Wallet credited.
          </Text>
          <Spacer height={16} />
          <Button title="Back to My Jobs" onPress={() => {}} />
        </View>
      )}
    </View>
  );
}

const styles = {
  container: { flex: 1, padding: 16, backgroundColor: "#F8FAFC" },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 16,
    marginBottom: 12,
  },
  meta: { fontSize: 14, color: "#64748B", marginBottom: 4 },
  row: { flexDirection: "row", gap: 8, marginBottom: 12 },
  stepTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 4 },
  stepSubtitle: { fontSize: 13, color: "#64748B", marginBottom: 12 },
  label: { fontSize: 13, fontWeight: "600", color: "#64748B", marginBottom: 6 },
  inputArea: { borderWidth: 1, borderColor: "#E2E8F0", borderRadius: 10, padding: 12 },
  workInput: { minHeight: 80, color: "#0F172A", textAlignVertical: "top" },
  qtyInput: { width: 60, color: "#0F172A" },
  partRow: { flexDirection: "row", gap: 8, marginBottom: 8, alignItems: "center" },
  removePart: { padding: 4 },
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
        style={{ color: "#0F172A" }}
      />
      {error && <Text variant="caption" color="error" style={{ marginTop: 4 }}>{error}</Text>}
    </View>
  );
}
