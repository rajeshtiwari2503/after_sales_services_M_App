/**
 * SaaS Techify Mobile — Register screen.
 * Customer signup via POST /api/auth/register (customerOnboardSchema).
 */

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button, Input, Text, Spacer } from "@/components";
import { View as RNView } from "react-native";
import { useAuthActions } from "@/features/auth/useAuthActions";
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
    <RNView style={styles.container}>
      <Text variant="heading" color="text" style={styles.heading}>
        {i18n.t("register_title")}
      </Text>
      <Spacer height={24} />
      <Input
        label={i18n.t("full_name")}
        placeholder="John Doe"
        value={nameValue}
        onChangeText={((register("name").onChange as unknown) as (text: string) => void)}
        error={errors.name?.message}
        accessibilityLabel={i18n.t("full_name")}
      />
      <Spacer height={16} />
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
      <Spacer height={16} />
      <Input
        label={i18n.t("phone")}
        placeholder="+91 98765 43210"
        value={watch("phone", "") ?? ""}
        onChangeText={((register("phone").onChange as unknown) as (text: string) => void)}
        error={errors.phone?.message}
        keyboardType="phone-pad"
        accessibilityLabel={i18n.t("phone")}
      />
      <Spacer height={16} />
      <Input
        label={i18n.t("password")}
        placeholder={i18n.t("password_placeholder")}
        value={passwordValue}
        onChangeText={((register("password").onChange as unknown) as (text: string) => void)}
        error={errors.password?.message}
        secureTextEntry
        accessibilityLabel={i18n.t("password")}
      />
      <Spacer height={16} />
      <Input
        label={i18n.t("confirm_password")}
        placeholder={i18n.t("password_placeholder")}
        value={confirmValue}
        onChangeText={((register("confirmPassword").onChange as unknown) as (text: string) => void)}
        error={
          errors.confirmPassword?.message ||
          (!passwordsMatch && confirmValue.length > 0
            ? i18n.t("validation_error")
            : undefined)
        }
        secureTextEntry
        accessibilityLabel={i18n.t("confirm_password")}
      />
      <Spacer height={12} />
      {serverError && (
        <RNView style={styles.errorBanner}>
          <Text variant="caption" color="error">{serverError}</Text>
        </RNView>
      )}
      <Spacer height={20} />
      <Button
        title={i18n.t("register")}
        onPress={handleSubmit(onSubmit)}
        loading={false}
        accessibilityLabel={i18n.t("register")}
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
