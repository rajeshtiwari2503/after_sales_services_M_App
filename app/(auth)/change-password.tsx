/**
 * SaaS Techify Mobile — Change password screen.
 * POST /api/auth/change-password { currentPassword, newPassword }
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
  currentPassword: z.string().min(1, i18n.t("validation_error")),
  newPassword: z.string().min(8, "Password must be at least 8 characters"),
});

type FormData = z.infer<typeof schema>;

export default function ChangePasswordScreen() {
  const { changePassword } = useAuthActions();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const currentValue = watch("currentPassword", "");
  const newValue = watch("newPassword", "");

  const onSubmit = async (data: FormData) => {
    setServerError(null);
    const result = await changePassword(data);
    if (!result.success) {
      const err = result.error as { message?: string } | undefined;
      setServerError(err?.message ?? i18n.t("error_occurred"));
    } else {
      setServerError(null);
    }
  };

  return (
    <RNView style={styles.container}>
      <Text variant="heading" color="text" style={styles.heading}>
        {i18n.t("change_password")}
      </Text>
      <Spacer height={24} />
      <Input
        label={i18n.t("current_password")}
        placeholder="••••••••"
        value={currentValue}
        onChangeText={((register("currentPassword").onChange as unknown) as (text: string) => void)}
        error={errors.currentPassword?.message}
        secureTextEntry
        accessibilityLabel={i18n.t("current_password")}
      />
      <Spacer height={16} />
      <Input
        label={i18n.t("new_password")}
        placeholder="••••••••"
        value={newValue}
        onChangeText={((register("newPassword").onChange as unknown) as (text: string) => void)}
        error={errors.newPassword?.message}
        secureTextEntry
        accessibilityLabel={i18n.t("new_password")}
      />
      <Spacer height={12} />
      {serverError && (
        <RNView style={styles.errorBanner}>
          <Text variant="caption" color="error">{serverError}</Text>
        </RNView>
      )}
      <Spacer height={20} />
      <Button
        title={i18n.t("change_password")}
        onPress={handleSubmit(onSubmit)}
        accessibilityLabel={i18n.t("change_password")}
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
