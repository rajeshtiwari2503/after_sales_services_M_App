/**
 * SaaS Techify Mobile — Register screen.
 * Customer signup via POST /api/auth/register (customerOnboardSchema).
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

const schema = z.object({
  name: z.string().min(2, i18n.t("validation_error")),
  email: z.string().email(i18n.t("validation_error")),
  password: z.string().min(6, i18n.t("validation_error")),
  confirmPassword: z.string().min(6, i18n.t("validation_error")),
  phone: z.string().optional(),
  tenantId: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function RegisterScreen() {
  const { register: registerUser } = useAuthActions();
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

  const nameValue = watch("name", "");
  const emailValue = watch("email", "");
  const passwordValue = watch("password", "");
  const confirmValue = watch("confirmPassword", "");

  const onSubmit = (data: FormData) => {
    void registerUser(data).then((result) => {
      if (!result.success) {
        const err = result.error as { message?: string } | undefined;
        setServerError(err?.message ?? i18n.t("error_occurred"));
      }
    });
  };

  const passwordsMatch =
    passwordValue === confirmValue && passwordValue.length > 0;

  return (
    <View style={styles.container}>
      <View style={styles.authCard}>
        <Text variant="heading" color="text" style={styles.heading}>
          {i18n.t("register_title")}
        </Text>
        <Spacer height={theme.spacing.md} />
        <Input
          label={i18n.t("full_name")}
          placeholder="John Doe"
          value={nameValue}
          onChangeText={(t: string) => register("name").onChange(t as unknown as { target: { value: string } })}
          error={errors.name?.message}
          accessibilityLabel={i18n.t("full_name")}
        />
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
        <Spacer height={theme.spacing.md} />
        <Input
          label={i18n.t("phone")}
          placeholder="+91 98765 43210"
          value={watch("phone", "")}
          onChangeText={(t: string) => register("phone").onChange(t as unknown as { target: { value: string } })}
          error={errors.phone?.message}
          keyboardType="phone-pad"
          accessibilityLabel={i18n.t("phone")}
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
        <Spacer height={theme.spacing.md} />
        <Input
          label={i18n.t("confirm_password")}
          placeholder="••••••••"
          value={confirmValue}
          onChangeText={(t: string) => register("confirmPassword").onChange(t as unknown as { target: { value: string } })}
          error={
            errors.confirmPassword?.message ||
            (!passwordsMatch && confirmValue.length > 0
              ? i18n.t("validation_error")
              : undefined)
          }
          secureTextEntry
          accessibilityLabel={i18n.t("confirm_password")}
        />
        <Spacer height={theme.spacing.sm} />
        {serverError && (
          <View style={styles.errorBanner}>
            <Text variant="caption" color={theme.colors.error}>{serverError}</Text>
          </View>
        )}
        <Spacer height={theme.spacing.md} />
        <Button
          title={i18n.t("register")}
          onPress={handleSubmit(onSubmit)}
          accessibilityLabel={i18n.t("register")}
          style={styles.buttonFull}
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
  errorBanner: {
    backgroundColor: theme.colors.error + "15",
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  buttonFull: { marginTop: theme.spacing.md },
} as const;
