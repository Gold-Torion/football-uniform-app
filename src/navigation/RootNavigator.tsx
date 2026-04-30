import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useAuthStore, type PublicUser } from '../store/auth.store';
import { AuthStack } from './AuthStack';
import { MainTabs } from './MainTabs';
import { colors } from '../theme/colors';
import type { RootStackParamList } from './types';

const Root = createNativeStackNavigator<RootStackParamList>();

/**
 * A user is "fully onboarded" when they have completed every Etapa-1 step:
 *   phone verified → CPF verified → LGPD accepted.
 * Until then they stay inside the AuthStack regardless of whether an
 * accessToken exists.
 */
function isFullyOnboarded(user: PublicUser | null): boolean {
  return Boolean(user?.phoneE164 && user?.cpf && user?.lgpdConsentAt);
}

export function RootNavigator() {
  const hydrated    = useAuthStore((s) => s.hydrated);
  const accessToken = useAuthStore((s) => s.accessToken);
  const user        = useAuthStore((s) => s.user);
  const hydrate     = useAuthStore((s) => s.hydrate);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  if (!hydrated) {
    return (
      <View className="flex-1 items-center justify-center bg-arena-verde">
        <ActivityIndicator size="large" color={colors.arenaDourado} />
      </View>
    );
  }

  const showMain = Boolean(accessToken) && isFullyOnboarded(user);

  return (
    <NavigationContainer>
      <Root.Navigator screenOptions={{ headerShown: false }}>
        {showMain ? (
          <Root.Screen name="Main" component={MainTabs} />
        ) : (
          <Root.Screen name="Auth" component={AuthStack} />
        )}
      </Root.Navigator>
    </NavigationContainer>
  );
}
