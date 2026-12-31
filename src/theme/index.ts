/**
 * SaaS Techify Mobile — Design tokens / theme
 * Light theme first, dark-mode ready. Indigo #4F46E5 primary, slate neutrals,
 * 8-pt spacing, 12–16 px radius cards.
 */

import { Dimensions, Platform, StatusBar } from "react-native";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");
const IS_ANDROID = Platform.OS === "android";
const STATUS_BAR_HEIGHT = IS_ANDROID ? StatusBar.currentHeight ?? 0 : 0;

export const COLORS = {
  // Brand
  primary: "#4F46E5", // indigo-600
  primaryHover: "#4338CA", // indigo-700
  primaryLight: "#E0E7FF", // indigo-100

  // Status chips (match web app)
  status_open: "#3B82F6", // blue
  status_in_progress: "#F59E0B", // amber
  status_resolved: "#22C55E", // green
  status_closed: "#64748B", // slate
  status_cancelled: "#EF4444", // red

  // Priority chips (match web app)
  priority_critical: "#EF4444", // red
  priority_high: "#F97316", // orange
  priority_medium: "#F59E0B", // amber
  priority_low: "#22C55E", // green

  // Slate neutrals
  slate_50: "#F8FAFC",
  slate_100: "#F1F5F9",
  slate_200: "#E2E8F0",
  slate_300: "#CBD5E1",
  slate_400: "#94A3B8",
  slate_500: "#64748B",
  slate_600: "#475569",
  slate_700: "#334155",
  slate_800: "#1E293B",
  slate_900: "#0F172A",

  // Semantic
  success: "#22C55E",
  warning: "#F59E0B",
  error: "#EF4444",
  info: "#3B82F6",

  background: "#FFFFFF",
  surface: "#FFFFFF",
  surfaceElevated: "#F8FAFC",
  border: "#E2E8F0",
  divider: "#F1F5F9",
  text: "#0F172A",
  textSecondary: "#64748B",
  textMuted: "#94A3B8",
  inverse: "#FFFFFF",

  overlay: "rgba(15, 23, 42, 0.5)",
} as const;

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const TYPOGRAPHY = {
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },
  fontWeight: {
    regular: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
  },
  lineHeight: {
    sm: 20,
    md: 24,
    lg: 28,
    xl: 32,
  },
} as const;

export const SHADOW = {
  sm: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  lg: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
} as const;

export const LAYOUT = {
  SCREEN_WIDTH,
  SCREEN_HEIGHT,
  STATUS_BAR_HEIGHT,
  HEADER_HEIGHT: 56,
  TAB_BAR_HEIGHT: 80,
  CARD_RADIUS: RADIUS.lg,
  BUTTON_HEIGHT: 52,
  INPUT_HEIGHT: 52,
  MIN_TOUCH_TARGET: 44,
} as const;

export const theme = {
  colors: COLORS,
  radius: RADIUS,
  spacing: SPACING,
  typography: TYPOGRAPHY,
  shadow: SHADOW,
  layout: LAYOUT,
  isAndroid: IS_ANDROID,
} as const;

export type Theme = typeof theme;

export default theme;
