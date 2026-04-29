import { SafeAreaView, ScrollView, Text, View } from 'react-native';

/**
 * New Listing entry point. Etapa 1 only renders the form skeleton with the
 * step indicator — the field set, photo upload, SKU lookup popup (Adidas /
 * Nike / Puma only per Eduardo's note), continent → country cascade, and the
 * supplier confirmation modal land in Etapa 2.
 */
export function NewListingScreen() {
  const steps = ['SKU', 'Fotos', 'Detalhes', 'Revisar'] as const;

  return (
    <SafeAreaView className="flex-1 bg-surface-subtle">
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View className="bg-surface rounded-2xl p-4 border border-surface-border">
          <Text className="text-ink-3 text-xs font-semibold mb-3">PASSOS</Text>
          <View className="flex-row gap-2">
            {steps.map((label, i) => (
              <View key={label} className="flex-1">
                <View
                  className={`h-1 rounded-full ${i === 0 ? 'bg-primary' : 'bg-surface-border'}`}
                />
                <Text
                  className={`text-[11px] mt-1 ${i === 0 ? 'text-primary font-bold' : 'text-ink-3'}`}
                >
                  {label}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View className="mt-6 bg-surface rounded-2xl p-6 items-center border border-dashed border-surface-border">
          <Text className="text-ink-3 text-center">
            Formulário de anúncio (Etapa 2).{'\n'}
            Esta tela está reservada — campos completos chegam após a publicação na Play Store.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
