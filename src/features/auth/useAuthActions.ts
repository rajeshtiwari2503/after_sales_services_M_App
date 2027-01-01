/**
 * SaaS Techify Mobile — Auth actions hook.
 * Wraps the auth repository + auth store + SecureStore token persistence.
 */

import { useCallback } from "react";
import * as SecureStore from "expo-secure-store";
import { useAuthStore } from "@/store/auth";
import { AUTH_TOKEN } from "@/lib/config";
import { AuthRepository, MockAuthRepository } from "./authRepository";
import {
  LoginInput,
  RegisterInput,
  OnboardInput,
  ChangePasswordInput,
  ForgotPasswordInput,
  VerifyOtpInput,
  ResetPasswordInput,
} from "./authTypes";

let repository: AuthRepository | null = null;

export function getAuthRepository(): AuthRepository {
  if (!repository) {
    repository = new MockAuthRepository();
    // TODO: switch to RealAuthRepository once backend routes confirmed:
    // repository = new RealAuthRepository(apiClient);
  }
  return repository;
}

export function useAuthActions() {
  const { setSession, clearSession, setLoading } = useAuthStore();

  const setToken = useCallback(async (token: string | null) => {
    if (token) {
      await SecureStore.setItemAsync(AUTH_TOKEN, token);
    } else {
      await SecureStore.deleteItemAsync(AUTH_TOKEN);
    }
  }, []);

  const login = useCallback(
    async (input: LoginInput) => {
      setLoading(true);
      try {
        const { token, user } = await getAuthRepository().login(input);
        await setToken(token);
        setSession(token, user as import("@/store/auth").User);
        // Register device token for push notifications
        await useAuthStore.getState().registerDeviceToken();
        return { success: true, user };
      } catch (error) {
        return { success: false, error };
      } finally {
        setLoading(false);
      }
    },
    [setSession, setToken, setLoading]
  );

  const logout = useCallback(async () => {
    try {
      await getAuthRepository().logout();
    } catch {
      // ignore logout errors; always clear local session
    }
    await setToken(null);
    clearSession();
  }, [clearSession, setToken]);

  const register = useCallback(
    async (input: RegisterInput) => {
      setLoading(true);
      try {
        const result = await getAuthRepository().register(input);
        return { success: true, result };
      } catch (error) {
        return { success: false, error };
      } finally {
        setLoading(false);
      }
    },
    [setLoading]
  );

  const onboard = useCallback(
    async (input: OnboardInput) => {
      setLoading(true);
      try {
        const result = await getAuthRepository().onboard(input);
        return { success: true, result };
      } catch (error) {
        return { success: false, error };
      } finally {
        setLoading(false);
      }
    },
    [setLoading]
  );

  const me = useCallback(async () => {
    setLoading(true);
    try {
      const user = await getAuthRepository().me();
      const token = await SecureStore.getItemAsync(AUTH_TOKEN);
      if (token && user) {
        setSession(token, user as any);
      }
      return { success: true, user };
    } catch (error) {
      return { success: false, error };
    } finally {
      setLoading(false);
    }
  }, [setSession, setLoading]);

  const changePassword = useCallback(
    async (input: ChangePasswordInput) => {
      setLoading(true);
      try {
        await getAuthRepository().changePassword(input);
        return { success: true };
      } catch (error) {
        return { success: false, error };
      } finally {
        setLoading(false);
      }
    },
    [setLoading]
  );

  const forgotPassword = useCallback(
    async (input: ForgotPasswordInput) => {
      setLoading(true);
      try {
        const result = await getAuthRepository().forgotPassword(input);
        return { success: true, result };
      } catch (error) {
        return { success: false, error };
      } finally {
        setLoading(false);
      }
    },
    [setLoading]
  );

  const verifyOtp = useCallback(
    async (input: VerifyOtpInput) => {
      setLoading(true);
      try {
        await getAuthRepository().verifyOtp(input);
        return { success: true };
      } catch (error) {
        return { success: false, error };
      } finally {
        setLoading(false);
      }
    },
    [setLoading]
  );

  const resetPassword = useCallback(
    async (input: ResetPasswordInput) => {
      setLoading(true);
      try {
        await getAuthRepository().resetPassword(input);
        return { success: true };
      } catch (error) {
        return { success: false, error };
      } finally {
        setLoading(false);
      }
    },
    [setLoading]
  );

  return {
    login,
    logout,
    register,
    onboard,
    me,
    changePassword,
    forgotPassword,
    verifyOtp,
    resetPassword,
  };
}
