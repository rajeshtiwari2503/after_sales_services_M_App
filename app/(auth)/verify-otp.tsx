/**
 * SaaS Techify Mobile — Forgot password step 2: verify OTP.
 * POST /api/auth/verify-otp { token, otp } → { verified, token, role }
 */

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button, Input, Text, Spacer } from "@/components";
import { View as RNView } from "react-native";
import { useAuthActions } from "@/features/auth/useAuthActions";
import i18n from "@/i18n";
import { useRouter } from "expo-router";

const schema = z.object({
  token: z.string().min(1, i18n.t("validation_error")),
  otp: z.string().length(6, i18n.t("validation_error")),
});

type FormData = z.infer<typeof schema>;

export default function VerifyOtpScreen() {
  const router = useRouter();
  const { verifyOtp } = useAuthActions();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const otpValue = watch("otp", "");

  const onSubmit = async (data: FormData) => {
    setServerError(null);
    const result = await verifyOtp(data);
    if (!result.success) {
      const err = result.error as { message?: string } | undefined;
      setServerError(err?.message ?? i18n.t("error_occurred"));
    } else {
      router.push("/(auth)/reset-password");
    }
  };

  return (
    <RNView style={styles.container}>
      <Text variant="heading" color="text" style={styles.heading}>
        {i18n.t("verify_otp")}
      </Text>
      <Spacer height={24} />
      <Text variant="body" color="textSecondary" style={styles.subtitle}>
        Enter the 6-digit OTP sent to your email
      </Text>
      <Spacer height={24} />
      <Input
        label={i18n.t("otp")}
        placeholder="123456"
        value={otpValue}
        onChangeText={((register("otp").onChange as unknown) as (text: string) => void)}
        error={errors.otp?.message}
        keyboardType="numeric"
        accessibilityLabel={i18n.t("otp")}
      />
      <Spacer height={12} />
      {serverError && (
        <RNView style={styles.errorBanner}>
          <Text variant="caption" color="error">{serverError}</Text>
        </RNView>
      )}
      <Spacer height={20} />
      <Button
        title={i18n.t("verify_otp")}
        onPress={handleSubmit(onSubmit)}
        accessibilityLabel={i18n.t("verify_otp")}
      />
      <Spacer height={16} />
      <Button
        variant="ghost"
        title={i18n.t("send_otp")}
        onPress={() => router.back()}
        accessibilityLabel={i18n.t("send_otp")}
      />
    </RNView>
  );
}

const styles = {
  container: { flex: 1, padding: 20, justifyContent: "center" },
  heading: { fontSize: 24, fontWeight: "bold", marginBottom: 8 },
  subtitle: { fontSize: 14, color: "#64748B" },
  errorBanner: {
    backgroundColor: "#FEE2E2",
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
} as const;
