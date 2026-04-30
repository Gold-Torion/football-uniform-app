import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';

/**
 * Source-of-truth auth state. Tokens persist in expo-secure-store (Keychain on
 * iOS, KeyStore-backed EncryptedSharedPreferences on Android); the
 * user-profile snapshot lives only in memory because re-fetching it on app
 * boot is cheap and lets us reflect server-side changes (suspension, rating
 * updates, etc.) immediately.
 */

export interface PublicUser {
  userId: string;
  displayName: string;
  email?: string;
  phoneE164?: string;
  cpf?: string;
  lgpdConsentAt?: string;
  ratingAvgAsSeller?: number;
  ratingCountAsSeller: number;
  ratingAvgAsBuyer?: number;
  ratingCountAsBuyer: number;
  listingsActiveCount: number;
  mpcPurchasesCount: number;
  status: 'ACTIVE' | 'SUSPENDED' | 'DELETED';
  createdAt: string;
}

interface Session {
  accessToken: string;
  refreshToken: string;
  user: PublicUser;
}

interface AuthState {
  hydrated: boolean;
  accessToken: string | null;
  refreshToken: string | null;
  user: PublicUser | null;
  hydrate: () => Promise<void>;
  setSession: (s: Session) => Promise<void>;
  clear: () => Promise<void>;
}

const ACCESS_KEY = 'adm.accessToken';
const REFRESH_KEY = 'adm.refreshToken';

export const useAuthStore = create<AuthState>((set, get) => ({
  hydrated: false,
  accessToken: null,
  refreshToken: null,
  user: null,

  async hydrate() {
    if (get().hydrated) return;
    const [accessToken, refreshToken] = await Promise.all([
      SecureStore.getItemAsync(ACCESS_KEY),
      SecureStore.getItemAsync(REFRESH_KEY),
    ]);
    set({
      hydrated: true,
      accessToken: accessToken ?? null,
      refreshToken: refreshToken ?? null,
    });
  },

  async setSession(s) {
    await Promise.all([
      SecureStore.setItemAsync(ACCESS_KEY, s.accessToken),
      SecureStore.setItemAsync(REFRESH_KEY, s.refreshToken),
    ]);
    set({
      accessToken: s.accessToken,
      refreshToken: s.refreshToken,
      user: s.user,
    });
  },

  async clear() {
    await Promise.all([
      SecureStore.deleteItemAsync(ACCESS_KEY),
      SecureStore.deleteItemAsync(REFRESH_KEY),
    ]);
    set({ accessToken: null, refreshToken: null, user: null });
  },
}));
