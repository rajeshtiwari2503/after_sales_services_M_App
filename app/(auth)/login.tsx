/**
 * SaaS Techify Mobile — Auth screens: Login, Register, Forgot Password, Verify OTP, Reset Password, Change Password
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

// ===== LOGIN SCREEN ==========================================================
export default function LoginScreen() {
  const { login } = useAuthActions();
  const [serverError, setServerError] = useState<string | null>(null);
  const styles = useScreenStyles();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<{
    email: string;
    password: string;
  }>({
    resolver: zodResolver(
      z.object({
        email: z.string().email(i18n.t("validation_error")),
        password: z.string().min(6, i18n.t("validation_error")),
      }),
    ),
  });

  const emailValue = watch("email", "");
  const passwordValue = watch("password", "");

  const onSubmit = (data: { email: string; password: string }) => {
    void login(data).then((result) => {
      if (!result.success) {
        const err = result.error as { message?: string } | undefined;
        setServerError(err?.message ?? i18n.t("error_occurred"));
      }
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.authCard}>
        <Text variant="heading" color="text" style={styles.heading}>
          {i18n.t("login_title")}
        </Text>
        <Spacer height={theme.spacing.md} />
        <Text variant="body" color={theme.colors.textSecondary} style={styles.subtitle}>
          {i18n.t("email")}
        </Text>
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
        <Spacer height={theme.spacing.md} />
        <Input
          label={i18n.t("password")}
          placeholder="••••••••"
          value={passwordValue}
          onChangeText={(t: string) => register("password").onChange(t as unknown as { target: { value: string } })}
          error={errors.password?.message}
          secureTextEntry
          accessibilityLabel={i18n.t("password")}
        />
        <Spacer height={theme.spacing.sm} />
        {serverError && (
          <View style={styles.errorBanner}>
            <Text variant="caption" color={theme.colors.error}>{serverError}</Text>
          </View>
        )}
        <Spacer height={theme.spacing.md} />
        <Button
          title={i18n.t("login")}
          onPress={handleSubmit(onSubmit)}
          accessibilityLabel={i18n.t("login")}
          style={styles.buttonFull}
        />
        <Spacer height={theme.spacing.md} />
        <Button variant="outline" title={i18n.t("register")} onPress={() => {}} accessibilityLabel={i18n.t("register")} />
        <Spacer height={theme.spacing.sm} />
        <Button variant="ghost" title={i18n.t("forgot_password")} onPress={() => {}} accessibilityLabel={i18n.t("forgot_password")} />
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
