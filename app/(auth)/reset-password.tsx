/**
 * SaaS Techify Mobile — Forgot password step 3: reset password.
 * POST /api/auth/reset-password { token, otp, password, confirmPassword }
 */

import { useState } from "react";
import { View } from "react-native";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button, Input, Text, Spacer } from "@/components";
import { useAuthActions } from "@/features/auth/useAuthActions";
import { theme } from "@/theme";
import i18n from "@/i18n";
import { useRouter } from "expo-router";

const schema = z.object({
  token: z.string().min(1, i18n.t("validation_error")),
  otp: z.string().length(6, i18n.t("validation_error")),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string().min(8, "Password must be at least 8 characters"),
});

type FormData = z.infer<typeof schema>;

export default function ResetPasswordScreen() {
  const router = useRouter();
  const { resetPassword } = useAuthActions();
  const [serverError, setServerError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const token = watch("token", "");
  const otp = watch("otp", "");

  const onSubmit = async (data: FormData) => {
    setServerError(null);
    const result = await resetPassword({ token, otp, password: data.password, confirmPassword: data.confirmPassword });
    if (!result.success) {
      const err = result.error as { message?: string } | undefined;
      setServerError(err?.message ?? i18n.t("error_occurred"));
    } else {
      setDone(true);
    }
  };

  if (done) {
    return (
      <View style={styles.container}>
        <View style={styles.authCard}>
          <Text variant="heading" color="text" style={styles.heading}>
            {i18n.t("reset_password")}
          </Text>
          <Spacer height={theme.spacing.md} />
          <Text variant="body" color={theme.colors.success} style={styles.subtitle}>
            Password reset successful
          </Text>
          <Spacer height={theme.spacing.md} />
          <Button
            title={i18n.t("login")}
            onPress={() => router.replace("/(auth)/login")}
            accessibilityLabel={i18n.t("login")}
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
          {i18n.t("reset_password")}
        </Text>
        <Spacer height={theme.spacing.md} />
        <Input
          label="New Password"
          placeholder="••••••••"
          value={watch("password", "")}
          onChangeText={(t: string) => register("password").onChange(t as unknown as { target: { value: string } })}
          error={errors.password?.message}
          secureTextEntry
          accessibilityLabel="New Password"
        />
        <Spacer height={theme.spacing.md} />
        <Input
          label="Confirm Password"
          placeholder="••••••••"
          value={watch("confirmPassword", "")}
          onChangeText={(t: string) => register("confirmPassword").onChange(t as unknown as { target: { value: string } })}
          error={errors.confirmPassword?.message}
          secureTextEntry
          accessibilityLabel="Confirm Password"
        />
        <Spacer height={theme.spacing.sm} />
        {serverError && (
          <View style={styles.errorBanner}>
            <Text variant="caption" color={theme.colors.error}>{serverError}</Text>
          </View>
        )}
        <Spacer height={theme.spacing.md} />
        <Button
          title={i18n.t("reset_password")}
          onPress={handleSubmit(onSubmit)}
          accessibilityLabel={i18n.t("reset_password")}
          style={styles.buttonFull}
        />
        <Spacer height={theme.spacing.md} />
        <Button
          variant="ghost"
          title={i18n.t("login")}
          onPress={() => router.replace("/(auth)/login")}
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
