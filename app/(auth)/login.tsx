/**
 * SaaS Techify Mobile — Login screen.
 * Validates with zod + react-hook-form. Calls auth repository (mock pending backend).
 */

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Button,
  Input,
  Text,
  Spacer,
} from "@/components";
import { View as RNView } from "react-native";
import { useAuthActions } from "@/features/auth/useAuthActions";
import i18n from "@/i18n";

const schema = z.object({
  email: z.string().email(i18n.t("validation_error")),
  password: z.string().min(6, i18n.t("validation_error")),
});

type FormData = z.infer<typeof schema>;

export default function LoginScreen() {
  const { login } = useAuthActions();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const emailValue = watch("email", "");
  const passwordValue = watch("password", "");

  const onSubmit = (data: FormData) => {
    void login(data).then((result) => {
      if (!result.success) {
        const err = result.error as { message?: string } | undefined;
        setServerError(err?.message ?? i18n.t("error_occurred"));
      }
    });
  };

  return (
    <RNView style={styles.container}>
      <Text variant="heading" color="text" style={styles.heading}>
        {i18n.t("login_title")}
      </Text>
      <Spacer height={24} />
      <Text variant="body" color="textSecondary" style={styles.subtitle}>
        {i18n.t("email")}
      </Text>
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
        label={i18n.t("password")}
        placeholder={i18n.t("password_placeholder")}
        value={passwordValue}
        onChangeText={((register("password").onChange as unknown) as (text: string) => void)}
        error={errors.password?.message}
        secureTextEntry
        accessibilityLabel={i18n.t("password")}
      />
      <Spacer height={12} />
      {serverError && (
        <RNView style={styles.errorBanner}>
          <Text variant="caption" color="error">{serverError}</Text>
        </RNView>
      )}
      <Spacer height={20} />
      <Button
        title={i18n.t("login")}
        onPress={handleSubmit(onSubmit)}
        accessibilityLabel={i18n.t("login")}
      />
      <Spacer height={16} />
      <Button
        variant="outline"
        title={i18n.t("register")}
        onPress={() => {
          // TODO: navigate to register screen once created
        }}
        accessibilityLabel={i18n.t("register")}
      />
      <Spacer height={12} />
      <Button
        variant="ghost"
        title={i18n.t("forgot_password")}
        onPress={() => {
          // TODO: navigate to forgot-password flow once created
        }}
        accessibilityLabel={i18n.t("forgot_password")}
      />
    </RNView>
  );
}

const styles = {
  container: { flex: 1, padding: 20, justifyContent: "center" },
  heading: { fontSize: 24, fontWeight: "bold", marginBottom: 8 },
  subtitle: { fontSize: 14, color: "#64748B", marginBottom: 20 },
  errorBanner: {
    backgroundColor: "#FEE2E2",
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
} as const;
