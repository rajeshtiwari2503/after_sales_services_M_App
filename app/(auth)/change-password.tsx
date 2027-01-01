/**
 * SaaS Techify Mobile — Change password screen.
 * POST /api/auth/change-password { currentPassword, newPassword }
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
  currentPassword: z.string().min(1, i18n.t("validation_error")),
  newPassword: z.string().min(8, "Password must be at least 8 characters"),
});

type FormData = z.infer<typeof schema>;

export default function ChangePasswordScreen() {
  const { changePassword } = useAuthActions();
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
    <View style={styles.container}>
      <View style={styles.authCard}>
        <Text variant="heading" color="text" style={styles.heading}>
          {i18n.t("change_password")}
        </Text>
        <Spacer height={theme.spacing.md} />
        <Input
          label={i18n.t("current_password")}
          placeholder="••••••••"
          value={currentValue}
          onChangeText={(t: string) => register("currentPassword").onChange(t as unknown as { target: { value: string } })}
          error={errors.currentPassword?.message}
          secureTextEntry
          accessibilityLabel={i18n.t("current_password")}
        />
        <Spacer height={theme.spacing.md} />
        <Input
          label={i18n.t("new_password")}
          placeholder="••••••••"
          value={newValue}
          onChangeText={(t: string) => register("newPassword").onChange(t as unknown as { target: { value: string } })}
          error={errors.newPassword?.message}
          secureTextEntry
          accessibilityLabel={i18n.t("new_password")}
        />
        <Spacer height={theme.spacing.sm} />
        {serverError && (
          <View style={styles.errorBanner}>
            <Text variant="caption" color={theme.colors.error}>{serverError}</Text>
          </View>
        )}
        <Spacer height={theme.spacing.md} />
        <Button
          title={i18n.t("change_password")}
          onPress={handleSubmit(onSubmit)}
          accessibilityLabel={i18n.t("change_password")}
          style={styles.buttonFull}
        />
      </View>
    </View>
  );
}
