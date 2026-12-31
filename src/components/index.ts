/**
 * SaaS Techify Mobile — Design-system primitives.
 * All touchables have accessibility labels, min 44 pt targets, theme-driven.
 */

import {
  View,
  Text as RNText,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Platform,
  type StyleProp,
  type ViewStyle,
  type TextStyle,
} from "react-native";
import { theme, Theme } from "@/theme";

type ColorKey = keyof typeof theme.colors;

interface TextProps {
  children: React.ReactNode;
  style?: StyleProp<TextStyle>;
  color?: ColorKey;
  variant?: "heading" | "body" | "caption" | "label" | "button";
  accessibilityLabel?: string;
}

export function Text({
  children,
  style,
  color = "text",
  variant = "body",
  accessibilityLabel,
}: TextProps) {
  const base = theme.typography;
  const variants: Record<string, TextStyle> = {
    heading: { fontSize: base.fontSize.xxl, fontWeight: base.fontWeight.bold },
    body: { fontSize: base.fontSize.md, fontWeight: base.fontWeight.regular },
    caption: { fontSize: base.fontSize.sm, fontWeight: base.fontWeight.regular },
    label: { fontSize: base.fontSize.sm, fontWeight: base.fontWeight.medium },
    button: { fontSize: base.fontSize.md, fontWeight: base.fontWeight.semibold },
  };
  return (
    <RNText
      style={[
        styles.base,
        { color: theme.colors[color] },
        variants[variant],
        style,
      ]}
      accessibilityLabel={accessibilityLabel}
    >
      {children}
    </RNText>
  );
}

interface ViewProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}
export function ViewWrapper({ children, style }: ViewProps) {
  return <View style={style}>{children}</View>;
}

interface ButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: "primary" | "outline" | "ghost";
  loading?: boolean;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

export function Button({
  title,
  onPress,
  disabled = false,
  variant = "primary",
  loading = false,
  accessibilityLabel,
  style,
}: ButtonProps) {
  const handlePress = () => {
    if (disabled || loading) return;
    onPress();
  };

  const variants: Record<string, ViewStyle> = {
    primary: {
      backgroundColor: theme.colors.primary,
    },
    outline: {
      backgroundColor: "transparent",
      borderWidth: 1.5,
      borderColor: theme.colors.primary,
    },
    ghost: {
      backgroundColor: "transparent",
    },
  };

  const textColor =
    variant === "primary"
      ? theme.colors.inverse
      : variant === "outline"
      ? theme.colors.primary
      : theme.colors.textSecondary;

  return (
    <TouchableOpacity
      style={[styles.button, variants[variant], style]}
      onPress={handlePress}
      disabled={disabled || loading}
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityRole="button"
      activeOpacity={0.8}
      minWidth={theme.layout.MIN_TOUCH_TARGET}
      minHeight={theme.layout.MIN_TOUCH_TARGET}
    >
      {loading ? (
        <ActivityIndicator size="small" color={theme.colors.inverse} />
      ) : (
        <Text variant="button" color={variant === "primary" ? "inverse" : "text"}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}

interface InputProps {
  value: string;
  onChangeText: (text: string) => void;
  label?: string;
  placeholder?: string;
  secureTextEntry?: boolean;
  error?: string;
  keyboardType?: string;
  accessibilityLabel?: string;
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
}

export function Input({
  value,
  onChangeText,
  label,
  placeholder,
  secureTextEntry = false,
  error,
  keyboardType,
  accessibilityLabel,
  autoCapitalize = "none",
}: InputProps) {
  return (
    <View style={styles.inputContainer}>
      {label && (
        <Text variant="label" color="textSecondary" style={styles.label}>
          {label}
        </Text>
      )}
      <RNText
        style={[
          styles.input,
          error && { borderColor: theme.colors.error, borderWidth: 1.5 },
        ]}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        placeholder={placeholder}
        keyboardType={keyboardType as any}
        accessibilityLabel={accessibilityLabel}
        autoCapitalize={autoCapitalize}
      />
      {error && <Text variant="caption" color="error" style={styles.errorText}>{error}</Text>}
    </View>
  );
}

interface CardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  padding?: number;
}

export function Card({ children, style, padding = theme.spacing.lg }: CardProps) {
  return (
    <View
      style={[
        styles.card,
        { padding },
        style,
      ]}
    >
      {children}
    </View>
  );
}

interface ChipProps {
  children: React.ReactNode;
  color?: ColorKey;
  style?: StyleProp<ViewStyle>;
}

export function Chip({ children, color = "primary", style }: ChipProps) {
  return (
    <View
      style={[
        styles.chip,
        { backgroundColor: theme.colors[color] },
        style,
      ]}
    >
      <Text variant="caption" color="inverse" style={styles.chipText}>
        {children}
      </Text>
    </View>
  );
}

export function Spacer({ height = theme.spacing.md }: { height?: number }) {
  return <View style={[styles.spacer, { height }]} />;
}

const styles = StyleSheet.create({
  base: {
    fontFamily: Platform.OS === "ios" ? "System" : undefined,
    includeFontPadding: false,
  },
  button: {
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.md,
    alignItems: "center",
    justifyContent: "center",
    minWidth: theme.layout.MIN_TOUCH_TARGET,
    minHeight: theme.layout.MIN_TOUCH_TARGET,
  },
  inputContainer: {
    marginBottom: theme.spacing.md,
  },
  label: {
    marginBottom: theme.spacing.xs,
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.slate_300,
    borderRadius: theme.radius.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text,
    backgroundColor: theme.colors.background,
    minHeight: theme.layout.INPUT_HEIGHT,
  },
  errorText: {
    marginTop: theme.spacing.xs,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  chip: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.radius.full,
    alignItems: "center",
    justifyContent: "center",
  },
  chipText: {
    fontWeight: theme.typography.fontWeight.medium,
  },
  spacer: {},
});

export type { Theme, ColorKey };
