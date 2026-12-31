/**
 * SaaS Techify Mobile — Auth store (Zustand)
 *
 * Session state: user, token, role, isAssigned, isAuthenticated, isLoading.
 * Token lives ONLY in expo-secure-store; never in local state persistence.
 * 401 anywhere => clear session => login screen.
 */

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import * as SecureStore from "expo-secure-store";
import { Role, ROUTE_GROUPS, isPendingApprovalRole } from "@/lib/config";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  tenantId: string;
  isAssigned: boolean;
  serviceCenterId?: string;
  deviceTokens?: string[];
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isPendingApproval: boolean;
  routeGroup: string | null;

  setSession: (token: string, user: User) => void;
  clearSession: () => void;
  setLoading: (loading: boolean) => void;
  refreshRoute: () => void;
}

const secureStore = {
  getItem: async (name: string) => SecureStore.getItemAsync(name),
  setItem: async (name: string, value: string) => {
    await SecureStore.setItemAsync(name, value);
  },
  removeItem: async (name: string) => {
    await SecureStore.deleteItemAsync(name);
  },
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: true,
      isPendingApproval: false,
      routeGroup: null,

      setSession: (token, user) => {
        const routeGroup = ROUTE_GROUPS[user.role] ?? "(auth)";
        const isPendingApproval =
          isPendingApprovalRole(user.role) && user.isAssigned === false;
        set({
          user,
          token,
          isAuthenticated: true,
          isLoading: false,
          isPendingApproval,
          routeGroup,
        });
      },

      clearSession: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false,
          isPendingApproval: false,
          routeGroup: null,
        });
      },

      setLoading: (loading) => set({ isLoading: loading }),

      refreshRoute: () => {
        const { user } = get();
        if (!user) {
          set({ routeGroup: null, isPendingApproval: false });
          return;
        }
        const routeGroup = ROUTE_GROUPS[user.role] ?? "(auth)";
        const isPendingApproval =
          isPendingApprovalRole(user.role) && user.isAssigned === false;
        set({ routeGroup, isPendingApproval });
      },
    }),
    {
      name: "techify-auth",
      storage: createJSONStorage(() => secureStore),
      // Only persist non-secret UI-derived state; token is re-read from SecureStore
      partialize: (state) => ({
        routeGroup: state.routeGroup,
        isPendingApproval: state.isPendingApproval,
      }),
    }
  )
);

export const useAuth = () => {
  const store = useAuthStore();
  return {
    user: store.user,
    token: store.token,
    isAuthenticated: store.isAuthenticated,
    isLoading: store.isLoading,
    isPendingApproval: store.isPendingApproval,
    routeGroup: store.routeGroup,
    setSession: store.setSession,
    clearSession: store.clearSession,
    setLoading: store.setLoading,
    refreshRoute: store.refreshRoute,
  };
};
