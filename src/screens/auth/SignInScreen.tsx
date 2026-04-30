import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as WebBrowser from 'expo-web-browser';
import * as Linking from 'expo-linking';
import {
  useAuthRequest,
  exchangeCodeAsync,
  type DiscoveryDocument,
} from 'expo-auth-session';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../../navigation/types';
import { useAuthStore } from '../../store/auth.store';
import { AuthApi } from '../../api/auth';
import { Env } from '../../utils/env';
import { BrandLogo } from '../../components/BrandLogo';
import { FeatureChips } from '../../components/FeatureChips';
import { AppleIcon, GoogleIcon } from '../../components/BrandIcons';

// Required by expo-auth-session to complete the auth session on redirect back.
WebBrowser.maybeCompleteAuthSession();

type Props = NativeStackScreenProps<AuthStackParamList, 'SignIn'>;

async function devSkipAuth(setSession: ReturnType<typeof useAuthStore.getState>['setSession']) {
  await setSession({
    accessToken: 'dev.preview.access.token',
    refreshToken: 'dev.preview.refresh.token',
    user: {
      userId: 'DEVPREVIEW0000000000000000',
      displayName: 'Marcos Silveira (DEV)',
      email: 'dev@arenadosmantos.local',
      phoneE164: '+5511999999999',
      cpf: '00000000000',
      lgpdConsentAt: new Date().toISOString(),
      ratingCountAsSeller: 0,
      ratingCountAsBuyer: 0,
      listingsActiveCount: 0,
      mpcPurchasesCount: 0,
      status: 'ACTIVE',
      createdAt: new Date().toISOString(),
    },
  });
}

export function SignInScreen({ navigation }: Props) {
  const [busy, setBusy] = useState(false);
  const setSession  = useAuthStore((s) => s.setSession);
  const accessToken = useAuthStore((s) => s.accessToken);
  const user        = useAuthStore((s) => s.user);

  // Build the proxy redirect URI with a returnUrl so auth.expo.io knows
  // how to send the OAuth result back to the running Expo Go app.
  const returnUrl    = Linking.createURL('--/expo-auth-session');
  const REDIRECT_URI = `https://auth.expo.io/@yuri-silva/arena-dos-mantos?returnUrl=${encodeURIComponent(returnUrl)}`;
  const GOOGLE_DISCOVERY: DiscoveryDocument = {
    authorizationEndpoint: 'https://accounts.google.com/o/oauth2/v2/auth',
    tokenEndpoint:         'https://oauth2.googleapis.com/token',
    revocationEndpoint:    'https://oauth2.googleapis.com/revoke',
  };

  const [request, response, promptAsync] = useAuthRequest(
    {
      clientId:    Env.googleClientIdWeb!,
      scopes:      ['openid', 'profile', 'email'],
      redirectUri: REDIRECT_URI,
      usePKCE:     true,
    },
    GOOGLE_DISCOVERY,
  );

  // Entrance animations
  const taglineY       = useSharedValue(12);
  const taglineOpacity = useSharedValue(0);
  const ctaY           = useSharedValue(20);
  const ctaOpacity     = useSharedValue(0);

  useEffect(() => {
    taglineY.value       = withDelay(420, withTiming(0, { duration: 480, easing: Easing.out(Easing.cubic) }));
    taglineOpacity.value = withDelay(420, withTiming(1, { duration: 480 }));
    ctaY.value           = withDelay(640, withTiming(0, { duration: 520, easing: Easing.out(Easing.cubic) }));
    ctaOpacity.value     = withDelay(640, withTiming(1, { duration: 520 }));
  }, [taglineY, taglineOpacity, ctaY, ctaOpacity]);

  // After Google returns the auth code, exchange it for an id_token via PKCE,
  // then send the id_token to our backend.
  useEffect(() => {
    if (response?.type !== 'success') return;
    const code = response.params?.code;
    if (!code || !request) {
      Alert.alert('Erro', 'Google não retornou um código válido. Tente novamente.');
      return;
    }
    setBusy(true);
    exchangeCodeAsync(
      {
        clientId:    Env.googleClientIdWeb!,
        code,
        redirectUri: REDIRECT_URI,
        extraParams: { code_verifier: request.codeVerifier ?? '' },
      },
      GOOGLE_DISCOVERY,
    )
      .then((tokenResult) => {
        const idToken = tokenResult.idToken;
        if (!idToken) throw new Error('No id_token in response');
        return AuthApi.google(idToken, 'web');
      })
      .then((session) => setSession(session))
      .catch((err) => {
        console.error('Google login error:', err);
        Alert.alert('Erro', 'Não foi possível fazer login com o Google. Tente novamente.');
      })
      .finally(() => setBusy(false));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [response]);

  // Smart redirect: once we have a session, send the user to the first
  // onboarding step they haven't completed yet.
  useEffect(() => {
    if (!accessToken || !user) return;
    if (!user.phoneE164)    { navigation.navigate('VerifyPhone');  return; }
    if (!user.cpf)          { navigation.navigate('VerifyCpf');    return; }
    if (!user.lgpdConsentAt){ navigation.navigate('LgpdConsent');  return; }
    // All verified → RootNavigator switches to MainTabs automatically.
  }, [accessToken, user, navigation]);

  const taglineStyle = useAnimatedStyle(() => ({
    opacity:   taglineOpacity.value,
    transform: [{ translateY: taglineY.value }],
  }));
  const ctaStyle = useAnimatedStyle(() => ({
    opacity:   ctaOpacity.value,
    transform: [{ translateY: ctaY.value }],
  }));

  const onGoogle = () => {
    setBusy(true);
    promptAsync().finally(() => setBusy(false));
  };

  const onApple = () => {
    // TODO(auth-mobile): expo-apple-authentication → AuthApi.apple()
    Alert.alert('Em breve', 'Login com Apple será disponibilizado em breve.');
  };

  return (
    <View className="flex-1">
      <LinearGradient
        colors={['#335336', '#2A4429', '#211B15']}
        locations={[0, 0.6, 1]}
        style={StyleSheet.absoluteFillObject}
      />
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          top: -60,
          left: '50%',
          marginLeft: -180,
          width: 360,
          height: 360,
          borderRadius: 180,
          backgroundColor: '#D4AF37',
          opacity: 0.08,
        }}
      />

      <SafeAreaView className="flex-1" edges={['top', 'bottom']}>
        <View className="flex-1 justify-between">
          {/* ── Top ───────────────────────────────────────────────── */}
          <View className="pt-6">
            <View className="items-center">
              <BrandLogo size={290} />
            </View>

            <Animated.View style={taglineStyle} className="px-8 mt-2 items-center">
              <View className="flex-row items-center gap-2 mb-4">
                <View style={{ height: 1, width: 32, backgroundColor: '#D4AF37', opacity: 0.6 }} />
                <View style={{ height: 6, width: 6, borderRadius: 3, backgroundColor: '#D4AF37' }} />
                <View style={{ height: 1, width: 32, backgroundColor: '#D4AF37', opacity: 0.6 }} />
              </View>
              <Text style={{ color: '#EAEAEA' }} className="text-[14px] leading-[22px] text-center max-w-[300px] font-semibold">
                Compre, venda e colecione camisas autênticas de futebol.
              </Text>
            </Animated.View>

            <Animated.View style={taglineStyle} className="mt-7 px-4">
              <FeatureChips />
            </Animated.View>
          </View>

          {/* ── Bottom: CTAs ──────────────────────────────────────── */}
          <Animated.View style={ctaStyle} className="px-6 pb-6">
            <Pressable
              onPress={onGoogle}
              disabled={busy}
              className="flex-row items-center justify-center gap-3 bg-white rounded-2xl py-[14px] mb-3 active:opacity-80"
              style={{ shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 14, shadowOffset: { width: 0, height: 8 }, elevation: 8 }}
            >
              <GoogleIcon size={20} />
              <Text className="text-ink-1 font-bold text-[15px]">Continuar com Google</Text>
            </Pressable>

            <Pressable
              onPress={onApple}
              disabled={busy}
              className="flex-row items-center justify-center gap-3 rounded-2xl py-[14px] active:opacity-80"
              style={{ backgroundColor: '#000', borderWidth: 1, borderColor: 'rgba(212,175,55,0.30)', shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 14, shadowOffset: { width: 0, height: 8 }, elevation: 8 }}
            >
              <AppleIcon size={20} color="#FFFFFF" />
              <Text className="text-white font-bold text-[15px]">Continuar com Apple</Text>
            </Pressable>

            {busy && <ActivityIndicator color="#D4AF37" className="mt-3" />}

            <Text className="text-center mt-5 text-arena-dourado-claro/60 text-[11px] leading-[16px]">
              Ao continuar você aceita nossa{' '}
              <Text className="text-arena-dourado font-semibold">Política de Privacidade</Text>
              {' '}e os{' '}
              <Text className="text-arena-dourado font-semibold">Termos de Uso</Text>.
            </Text>

            {__DEV__ && (
              <View className="mt-5 pt-4" style={{ borderTopWidth: 1, borderColor: 'rgba(212,175,55,0.18)', borderStyle: 'dashed' }}>
                <Text className="text-arena-dourado/50 text-[10px] uppercase font-bold tracking-[1.5px] mb-2 text-center">
                  Dev preview
                </Text>
                <Pressable
                  onPress={() => devSkipAuth(setSession)}
                  className="rounded-xl py-2.5 items-center"
                  style={{ backgroundColor: 'rgba(212,175,55,0.06)', borderWidth: 1, borderColor: 'rgba(212,175,55,0.20)' }}
                >
                  <Text className="text-arena-dourado-claro/80 font-semibold text-[13px]">Skip auth → Main tabs</Text>
                </Pressable>
              </View>
            )}
          </Animated.View>
        </View>
      </SafeAreaView>
    </View>
  );
}
