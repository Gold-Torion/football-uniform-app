/**
 * Strongly-typed route maps for React Navigation. Keep these declarations in
 * sync with the Stack/Tab.Navigator children — TypeScript catches typos at the
 * call site (`navigation.navigate('ScreenThatDoesNotExist')` becomes a compile
 * error rather than a silent no-op at runtime).
 */
import type { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  SignIn: undefined;
  VerifyPhone: undefined;
  VerifyCpf: undefined;
  LgpdConsent: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  NewListing: undefined;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
