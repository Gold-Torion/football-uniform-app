import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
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
import { HeroJerseys } from '../../components/HeroJerseys';
import { FeatureChips } from '../../components/FeatureChips';
import { AppleIcon, GoogleIcon } from '../../components/BrandIcons';

type Props = NativeStackScreenProps<AuthStackParamList, 'SignIn'>;

/**
 * Pushes a fake session into the store so the developer can preview the
 * Main tabs without a working OAuth/Twilio/CPF stack. Stripped from
 * production bundles by the surrounding `__DEV__` guard.
 */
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
  const setSession = useAuthStore((s) => s.setSession);

  // Staggered text/CTA entrance — runs once on mount.
  const titleY = useSharedValue(16);
  const titleOpacity = useSharedValue(0);
  const ctaY = useSharedValue(20);
  const ctaOpacity = useSharedValue(0);

  useEffect(() => {
    titleY.value = withDelay(380, withTiming(0, { duration: 480, easing: Easing.out(Easing.cubic) }));
    titleOpacity.value = withDelay(380, withTiming(1, { duration: 480 }));
    ctaY.value = withDelay(560, withTiming(0, { duration: 520, easing: Easing.out(Easing.cubic) }));
    ctaOpacity.value = withDelay(560, withTiming(1, { duration: 520 }));
  }, [titleY, titleOpacity, ctaY, ctaOpacity]);

  const titleStyle = useAnimatedStyle(() => ({
    opacity: titleOpacity.value,
    transform: [{ translateY: titleY.value }],
  }));
  const ctaStyle = useAnimatedStyle(() => ({
    opacity: ctaOpacity.value,
    transform: [{ translateY: ctaY.value }],
  }));

  const onGoogle = async () => {
    setBusy(true);
    try {
      // TODO(auth-mobile): expo-auth-session Google flow → AuthApi.google().
      navigation.navigate('VerifyPhone');
    } finally {
      setBusy(false);
    }
  };

  const onApple = async () => {
    setBusy(true);
    try {
      // TODO(auth-mobile): expo-apple-authentication → AuthApi.apple().
      navigation.navigate('VerifyPhone');
    } finally {
      setBusy(false);
    }
  };

  return (
    <View className="flex-1">
      {/* Layered background: deep navy → mid → near-black gives subtle depth. */}
      <LinearGradient
        colors={['#020617', '#0B1A2D', '#020617']}
        locations={[0, 0.55, 1]}
        style={StyleSheet.absoluteFillObject}
      />
      {/* Off-axis emerald glow positioned behind the hero — adds warmth. */}
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          top: -80,
          left: -120,
          width: 320,
          height: 320,
          borderRadius: 160,
          backgroundColor: '#16A34A',
          opacity: 0.18,
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          top: 120,
          right: -140,
          width: 320,
          height: 320,
          borderRadius: 160,
          backgroundColor: '#3B82F6',
          opacity: 0.10,
        }}
      />

      <SafeAreaView className="flex-1" edges={['top', 'bottom']}>
        <View className="flex-1 justify-between">
          {/* ── Top: hero + branding ─────────────────────────────────── */}
          <View className="pt-2">
            <View className="px-6">
              <HeroJerseys />
            </View>

            <Animated.View style={titleStyle} className="px-6 mt-4 items-center">
              <Text className="text-white text-[40px] font-black tracking-tight text-center leading-[44px]">
                Arena dos Mantos
              </Text>

              {/* Brazilian flag accent — green, yellow, blue. */}
              <View className="flex-row mt-3 gap-1.5">
                <View style={{ height: 3, width: 36, borderRadius: 2, backgroundColor: '#22C55E' }} />
                <View style={{ height: 3, width: 18, borderRadius: 2, backgroundColor: '#FACC15' }} />
                <View style={{ height: 3, width: 9, borderRadius: 2, backgroundColor: '#3B82F6' }} />
              </View>

              <Text className="text-white/55 text-[14px] mt-4 leading-[22px] text-center max-w-[300px]">
                O marketplace que conecta colecionadores de camisas de futebol em todo o Brasil.
              </Text>
            </Animated.View>

            <Animated.View style={titleStyle} className="mt-7 px-4">
              <FeatureChips />
            </Animated.View>
          </View>

          {/* ── Bottom: CTAs ─────────────────────────────────────────── */}
          <Animated.View style={ctaStyle} className="px-6 pb-6">
            <Pressable
              onPress={onGoogle}
              disabled={busy}
              className="flex-row items-center justify-center gap-3 bg-white rounded-2xl py-[14px] mb-3 active:opacity-80"
              style={{
                shadowColor: '#000',
                shadowOpacity: 0.25,
                shadowRadius: 12,
                shadowOffset: { width: 0, height: 6 },
                elevation: 6,
              }}
            >
              <GoogleIcon size={20} />
              <Text className="text-ink-1 font-bold text-[15px]">Continuar com Google</Text>
            </Pressable>

            <Pressable
              onPress={onApple}
              disabled={busy}
              className="flex-row items-center justify-center gap-3 bg-black rounded-2xl py-[14px] active:opacity-80 border border-white/10"
            >
              <AppleIcon size={20} color="#FFFFFF" />
              <Text className="text-white font-bold text-[15px]">Continuar com Apple</Text>
            </Pressable>

            {busy && <ActivityIndicator color="#22C55E" className="mt-3" />}

            <Text className="text-center mt-5 text-white/40 text-[11px] leading-[16px]">
              Ao continuar você aceita nossa{' '}
              <Text className="text-white/65 font-semibold">Política de Privacidade</Text>
              {' '}e os{' '}
              <Text className="text-white/65 font-semibold">Termos de Uso</Text>.
            </Text>

            {__DEV__ && (
              <View className="mt-5 pt-4 border-t border-dashed border-white/10">
                <Text className="text-white/30 text-[10px] uppercase font-bold tracking-[1.5px] mb-2 text-center">
                  Dev preview
                </Text>
                <Pressable
                  onPress={() => devSkipAuth(setSession)}
                  className="rounded-xl py-2.5 items-center bg-white/[0.04] border border-white/10"
                >
                  <Text className="text-white/55 font-semibold text-[13px]">Skip auth → Main tabs</Text>
                </Pressable>
              </View>
            )}
          </Animated.View>
        </View>
      </SafeAreaView>
    </View>
  );
}
