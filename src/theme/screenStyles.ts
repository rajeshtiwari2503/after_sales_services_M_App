/**
 * SaaS Techify Mobile — Shared Screen Styles
 * Consistent, lightweight styles used across all screens.
 * Uses theme tokens: indigo #4F46E5 primary, slate neutrals,
 * 8-pt spacing, 12–16 px radius cards.
 */

import { StyleSheet } from "react-native";
import { theme, Theme } from "@/theme";

export function useScreenStyles() {
  return StyleSheet.create({
    container: {
      flex: 1,
      padding: theme.spacing.lg,
      backgroundColor: theme.colors.background,
    },
    card: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.lg,
      borderWidth: 1,
      borderColor: theme.colors.border,
      padding: theme.spacing.lg,
      marginBottom: theme.spacing.lg,
      ...theme.shadow.sm,
    },
    cardElevated: {
      backgroundColor: theme.colors.surfaceElevated,
      borderRadius: theme.radius.lg,
      borderWidth: 1,
      borderColor: theme.colors.border,
      padding: theme.spacing.lg,
      marginBottom: theme.spacing.lg,
      ...theme.shadow.md,
    },
    row: {
      flexDirection: "row",
      gap: theme.spacing.sm,
      marginBottom: theme.spacing.md,
      alignItems: "center",
    },
    rowCenter: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    label: {
      fontSize: theme.typography.fontSize.sm,
      fontWeight: theme.typography.fontWeight.medium,
      color: theme.colors.textSecondary,
      marginBottom: theme.spacing.xs,
    },
    caption: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.textMuted,
    },
    textCenter: {
      textAlign: "center",
    },
    listContent: {
      paddingBottom: theme.spacing.xxl,
    },
    sectionTitle: {
      fontSize: theme.typography.fontSize.lg,
      fontWeight: theme.typography.fontWeight.semibold,
      color: theme.colors.text,
      marginBottom: theme.spacing.md,
    },
    buttonFull: {
      marginTop: theme.spacing.md,
    },
    inputArea: {
      borderWidth: 1,
      borderColor: theme.colors.slate_300,
      borderRadius: theme.radius.md,
      padding: theme.spacing.md,
    },
    shadowCard: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.lg,
      ...theme.shadow.md,
    },
  });
}
