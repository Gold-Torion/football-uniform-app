import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { MainTabParamList } from './types';

import { HomeScreen } from '../screens/home/HomeScreen';
import { NewListingScreen } from '../screens/listing/NewListingScreen';
import { colors } from '../theme/colors';

const Tab = createBottomTabNavigator<MainTabParamList>();

/**
 * Etapa 1 tabs are minimal: the user only sees their own listings ("Minhas
 * camisas") and the New Listing entry point. The full 5-tab demo layout
 * (Home / Search / Sell / Chat / Profile) lands in Etapa 2 — and the Chat
 * tab will not exist at all per Eduardo's signed decision.
 */
export function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.arenaDourado,
        tabBarInactiveTintColor: colors.ink3,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.surfaceBorder },
        headerStyle: { backgroundColor: colors.arenaVerde },
        headerTitleStyle: { color: colors.arenaDouradoClaro, fontWeight: '800' },
        headerTintColor: colors.arenaDouradoClaro,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Minhas camisas' }}
      />
      <Tab.Screen
        name="NewListing"
        component={NewListingScreen}
        options={{ title: 'Anunciar' }}
      />
    </Tab.Navigator>
  );
}
