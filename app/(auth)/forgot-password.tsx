/**
 * SaaS Techify Mobile — Forgot password step 1: request OTP.
 * POST /api/auth/forgot-password { email } → { token, role, emailSent }
 */

import { useState } from "react";
import { View } from "react-native";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button, Input, Text, Spacer } from "@/components";
import { useAuthActions } from "@/features/auth/useAuthActions";
import { theme } from "@/theme";
import { useScreenStyles } from "@/theme/screenStyles";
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
  const styles = useScreenStyles();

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
      <View style={styles.container}>
        <View style={styles.authCard}>
          <Text variant="heading" color="text" style={styles.heading}>
            {i18n.t("otp_sent")}
          </Text>
          <Spacer height={theme.spacing.md} />
          <Text variant="body" color={theme.colors.textSecondary} style={styles.subtitle}>
            {i18n.t("email")}: {emailValue}
          </Text>
          <Spacer height={theme.spacing.md} />
          <Button
            title={i18n.t("verify_otp")}
            onPress={() => router.push("/(auth)/verify-otp")}
            accessibilityLabel={i18n.t("verify_otp")}
            style={styles.buttonFull}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.authCard}>
        <Text variant="heading" color="text" style={styles.heading}>
          {i18n.t("forgot_password")}
        </Text>
        <Spacer height={theme.spacing.md} />
        <Input
          label={i18n.t("email")}
          placeholder={i18n.t("email_placeholder")}
          value={emailValue}
          onChangeText={(t: string) => register("email").onChange(t as unknown as { target: { value: string } })}
          error={errors.email?.message}
          keyboardType="email-address"
          autoCapitalize="none"
          accessibilityLabel={i18n.t("email")}
        />
        <Spacer height={theme.spacing.sm} />
        {serverError && (
          <View style={styles.errorBanner}>
            <Text variant="caption" color={theme.colors.error}>{serverError}</Text>
          </View>
        )}
        <Spacer height={theme.spacing.md} />
        <Button
          title={i18n.t("send_otp")}
          onPress={handleSubmit(onSubmit)}
          accessibilityLabel={i18n.t("send_otp")}
          style={styles.buttonFull}
        />
        <Spacer height={theme.spacing.md} />
        <Button
          variant="ghost"
          title={i18n.t("login")}
          onPress={() => router.back()}
          accessibilityLabel={i18n.t("login")}
        />
      </View>
    </View>
  );
}

const styles = {
  container: { flex: 1, padding: theme.spacing.lg, backgroundColor: theme.colors.background },
  authCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.lg,
    ...theme.shadow.md,
  },
  heading: { fontSize: theme.typography.fontSize.xl, fontWeight: theme.typography.fontWeight.bold, color: theme.colors.text, marginBottom: theme.spacing.md },
  subtitle: { fontSize: theme.typography.fontSize.sm, color: theme.colors.textSecondary, marginBottom: theme.spacing.md },
  errorBanner: {
    backgroundColor: theme.colors.error + "15",
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  buttonFull: { marginTop: theme.spacing.md },
} as const;
