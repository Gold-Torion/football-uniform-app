import { api } from './client';
import type { PublicUser } from '../store/auth.store';

export interface AuthSession {
  accessToken: string;
  refreshToken: string;
  user: PublicUser;
}

export type GooglePlatform = 'android' | 'ios' | 'web';

export const AuthApi = {
  getLgpdPrompt(): Promise<{ version: string; privacyPolicyUrl: string }> {
    return api.get('/auth/lgpd/current').then((r) => r.data);
  },
  google(idToken: string, platform: GooglePlatform): Promise<AuthSession> {
    return api.post('/auth/google', { idToken, platform }).then((r) => r.data);
  },
  apple(identityToken: string, fullName?: string): Promise<AuthSession> {
    return api.post('/auth/apple', { identityToken, fullName }).then((r) => r.data);
  },
  startPhoneVerification(phoneE164: string): Promise<void> {
    return api.post('/auth/phone/start', { phoneE164 }).then(() => undefined);
  },
  verifyPhone(phoneE164: string, code: string): Promise<AuthSession> {
    return api.post('/auth/phone/verify', { phoneE164, code }).then((r) => r.data);
  },
  verifyCpf(cpf: string): Promise<AuthSession> {
    return api.post('/auth/cpf/verify', { cpf }).then((r) => r.data);
  },
  recordLgpdConsent(accepted: boolean, version: string): Promise<AuthSession> {
    return api.post('/auth/lgpd/consent', { accepted, version }).then((r) => r.data);
  },
};
