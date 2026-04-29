import { Pressable, SafeAreaView, ScrollView, Text, View } from 'react-native';

import { useAuthStore } from '../../store/auth.store';

const LISTING_CAP = 20; // Eduardo's signed-off per-user cap.

/**
 * "Minhas camisas" — the only screen contracted for the Etapa 1 home tab.
 * Shows the user's own listings, the running counter against the 20-listing
 * cap, and a sign-out affordance. The full marketplace catalog/feed is an
 * Etapa 2 deliverable.
 */
export function HomeScreen() {
  const user = useAuthStore((s) => s.user);
  const clear = useAuthStore((s) => s.clear);

  const active = user?.listingsActiveCount ?? 0;
  const remaining = LISTING_CAP - active;

  return (
    <SafeAreaView className="flex-1 bg-surface-subtle">
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View className="bg-surface rounded-2xl p-4 mb-4 border border-surface-border">
          <Text className="text-ink-3 text-xs font-semibold">SEUS ANÚNCIOS</Text>
          <Text className="text-ink-1 text-3xl font-black mt-1">
            {active} <Text className="text-ink-3 text-base font-semibold">/ {LISTING_CAP}</Text>
          </Text>
          <Text className="text-ink-2 text-sm mt-1">
            {remaining > 0
              ? `Você ainda pode publicar ${remaining} ${remaining === 1 ? 'anúncio' : 'anúncios'}.`
              : 'Limite atingido. Conclua vendas para liberar espaço.'}
          </Text>
        </View>

        <View className="bg-surface rounded-2xl p-8 items-center border border-dashed border-surface-border">
          <Text className="text-ink-3 text-center">
            Você ainda não publicou nenhum anúncio.{'\n'}
            Toque em "Anunciar" para começar.
          </Text>
        </View>
      </ScrollView>

      <View className="px-6 pb-6">
        <Pressable
          onPress={() => void clear()}
          className="rounded-2xl py-3 items-center border border-surface-border bg-surface"
        >
          <Text className="text-ink-2 font-semibold">Sair</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
