/**
 * SaaS Techify Mobile — Forgot password step 3: reset password.
 * POST /api/auth/reset-password { token, otp, password, confirmPassword }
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

const schema = z
  .object({
    token: z.string().min(1, i18n.t("validation_error")),
    otp: z.string().length(6, i18n.t("validation_error")),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(8, "Password must be at least 8 characters"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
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

  const onSubmit = async (data: FormData) => {
    setServerError(null);
    const { token: _t, otp: _o, ...passwordData } = data;
  const result = await resetPassword({ token: _t, otp: _o, ...passwordData });
    if (!result.success) {
      const err = result.error as { message?: string } | undefined;
      setServerError(err?.message ?? i18n.t("error_occurred"));
    } else {
      setDone(true);
    }
  };

  if (done) {
    return (
      <RNView style={styles.container}>
        <Text variant="heading" color="text" style={styles.heading}>
          {i18n.t("reset_password")}
        </Text>
        <Spacer height={24} />
        <Text variant="body" color="success">
          Password reset successful
        </Text>
        <Spacer height={24} />
        <Button
          title={i18n.t("login")}
          onPress={() => router.replace("/(auth)/login")}
          accessibilityLabel={i18n.t("login")}
        />
      </RNView>
    );
  }

  return (
    <RNView style={styles.container}>
      <Text variant="heading" color="text" style={styles.heading}>
        {i18n.t("reset_password")}
      </Text>
      <Spacer height={24} />
      <Input
        label="New Password"
        placeholder="••••••••"
        value={watch("password", "")}
        onChangeText={((register("password").onChange as unknown) as (text: string) => void)}
        error={errors.password?.message}
        secureTextEntry
        accessibilityLabel="New Password"
      />
      <Spacer height={16} />
      <Input
        label="Confirm Password"
        placeholder="••••••••"
        value={watch("confirmPassword", "")}
        onChangeText={((register("confirmPassword").onChange as unknown) as (text: string) => void)}
        error={errors.confirmPassword?.message}
        secureTextEntry
        accessibilityLabel="Confirm Password"
      />
      <Spacer height={12} />
      {serverError && (
        <RNView style={styles.errorBanner}>
          <Text variant="caption" color="error">{serverError}</Text>
        </RNView>
      )}
      <Spacer height={20} />
      <Button
        title={i18n.t("reset_password")}
        onPress={handleSubmit(onSubmit)}
        accessibilityLabel={i18n.t("reset_password")}
      />
      <Spacer height={16} />
      <Button
        variant="ghost"
        title={i18n.t("login")}
        onPress={() => router.replace("/(auth)/login")}
        accessibilityLabel={i18n.t("login")}
      />
    </RNView>
  );
}

const styles = {
  container: { flex: 1, padding: 20, justifyContent: "center" },
  heading: { fontSize: 24, fontWeight: "bold", marginBottom: 8 },
  errorBanner: {
    backgroundColor: "#FEE2E2",
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
} as const;
