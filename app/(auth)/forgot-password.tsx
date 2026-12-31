/**
 * SaaS Techify Mobile — Forgot password step 1: request OTP.
 * POST /api/auth/forgot-password { email } → { token, role, emailSent }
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
  email: z.string().email(i18n.t("validation_error")),
});

type FormData = z.infer<typeof schema>;

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const { forgotPassword } = useAuthActions();
  const [serverError, setServerError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const emailValue = watch("email", "");

  const onSubmit = async (data: FormData) => {
    setServerError(null);
    const result = await forgotPassword(data);
    if (!result.success) {
      const err = result.error as { message?: string } | undefined;
      setServerError(err?.message ?? i18n.t("error_occurred"));
    } else {
      setSent(true);
    }
  };

  if (sent) {
    return (
      <RNView style={styles.container}>
        <Text variant="heading" color="text" style={styles.heading}>
          {i18n.t("otp_sent")}
        </Text>
        <Spacer height={16} />
        <Text variant="body" color="textSecondary" style={styles.subtitle}>
          {i18n.t("email")}: {emailValue}
        </Text>
        <Spacer height={24} />
        <Button
          title={i18n.t("verify_otp")}
          onPress={() => router.push("/(auth)/verify-otp")}
          accessibilityLabel={i18n.t("verify_otp")}
        />
      </RNView>
    );
  }

  return (
    <RNView style={styles.container}>
      <Text variant="heading" color="text" style={styles.heading}>
        {i18n.t("forgot_password")}
      </Text>
      <Spacer height={24} />
      <Input
        label={i18n.t("email")}
        placeholder={i18n.t("email_placeholder")}
        value={emailValue}
        onChangeText={((register("email").onChange as unknown) as (text: string) => void)}
        error={errors.email?.message}
        keyboardType="email-address"
        autoCapitalize="none"
        accessibilityLabel={i18n.t("email")}
      />
      <Spacer height={12} />
      {serverError && (
        <RNView style={styles.errorBanner}>
          <Text variant="caption" color="error">{serverError}</Text>
        </RNView>
      )}
      <Spacer height={20} />
      <Button
        title={i18n.t("send_otp")}
        onPress={handleSubmit(onSubmit)}
        accessibilityLabel={i18n.t("send_otp")}
      />
      <Spacer height={16} />
      <Button
        variant="ghost"
        title={i18n.t("login")}
        onPress={() => router.back()}
        accessibilityLabel={i18n.t("login")}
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
