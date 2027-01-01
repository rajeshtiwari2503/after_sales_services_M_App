/**
 * SaaS Techify Mobile — Forgot password step 2: verify OTP.
 * POST /api/auth/verify-otp { token, otp } → { verified, token, role }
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
  token: z.string().min(1, i18n.t("validation_error")),
  otp: z.string().length(6, i18n.t("validation_error")),
});

type FormData = z.infer<typeof schema>;

export default function VerifyOtpScreen() {
  const router = useRouter();
  const { verifyOtp } = useAuthActions();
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
    <View style={styles.container}>
      <View style={styles.authCard}>
        <Text variant="heading" color="text" style={styles.heading}>
          {i18n.t("verify_otp")}
        </Text>
        <Spacer height={theme.spacing.md} />
        <Text variant="body" color={theme.colors.textSecondary} style={styles.subtitle}>
          Enter the 6-digit OTP sent to your email
        </Text>
        <Spacer height={theme.spacing.md} />
        <Input
          label={i18n.t("otp")}
          placeholder="123456"
          value={otpValue}
          onChangeText={(t: string) => register("otp").onChange(t as unknown as { target: { value: string } })}
          error={errors.otp?.message}
          keyboardType="numeric"
          accessibilityLabel={i18n.t("otp")}
        />
        <Spacer height={theme.spacing.sm} />
        {serverError && (
          <View style={styles.errorBanner}>
            <Text variant="caption" color={theme.colors.error}>{serverError}</Text>
          </View>
        )}
        <Spacer height={theme.spacing.md} />
        <Button
          title={i18n.t("verify_otp")}
          onPress={handleSubmit(onSubmit)}
          accessibilityLabel={i18n.t("verify_otp")}
          style={styles.buttonFull}
        />
        <Spacer height={theme.spacing.md} />
        <Button
          variant="ghost"
          title={i18n.t("send_otp")}
          onPress={() => router.back()}
          accessibilityLabel={i18n.t("send_otp")}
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
