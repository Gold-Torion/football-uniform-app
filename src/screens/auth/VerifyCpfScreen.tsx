import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  Text,
  TextInput,
  View,
} from 'react-native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../../navigation/types';
import { isValidCpf, maskCpf, stripCpf } from '../../utils/cpf';

type Props = NativeStackScreenProps<AuthStackParamList, 'VerifyCpf'>;

/**
 * Realtime CPF input. Mask is applied on each keystroke; the mod-11 check
 * runs the moment 11 digits are present so the CTA flips to enabled exactly
 * when the input is valid.
 */
export function VerifyCpfScreen({ navigation }: Props) {
  const [raw, setRaw] = useState('');
  const [busy, setBusy] = useState(false);

  const digits = useMemo(() => stripCpf(raw), [raw]);
  const fullLength = digits.length === 11;
  const valid = fullLength && isValidCpf(digits);

  const status: 'idle' | 'invalid' | 'valid' = !fullLength
    ? 'idle'
    : valid
      ? 'valid'
      : 'invalid';

  const onSubmit = async () => {
    if (!valid) return;
    setBusy(true);
    try {
      // TODO(auth-mobile): AuthApi.verifyCpf(digits).
      navigation.navigate('LgpdConsent');
    } catch (err) {
      Alert.alert('CPF', 'Não foi possível validar o CPF.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-primary-900">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <View className="flex-1 px-6 pt-12">
          <Text className="text-white text-3xl font-black mb-2">Confirme seu CPF</Text>
          <Text className="text-white/60 mb-8">
            Usamos o CPF apenas para validar identidade — ele nunca aparece publicamente.
          </Text>

          <TextInput
            value={maskCpf(raw)}
            onChangeText={setRaw}
            placeholder="000.000.000-00"
            placeholderTextColor="rgba(255,255,255,0.3)"
            keyboardType="number-pad"
            maxLength={14}
            autoFocus
            className={[
              'bg-white/10 rounded-2xl px-4 py-4 text-white text-lg border',
              status === 'invalid' ? 'border-danger' : 'border-white/20',
            ].join(' ')}
          />

          {status === 'invalid' && (
            <Text className="text-danger mt-3 text-sm">
              CPF inválido. Verifique os dígitos e tente novamente.
            </Text>
          )}
          {status === 'valid' && (
            <Text className="text-brand mt-3 text-sm">CPF válido.</Text>
          )}
        </View>

        <View className="px-6 pb-12">
          <Pressable
            onPress={onSubmit}
            disabled={!valid || busy}
            className={`rounded-2xl py-4 items-center ${valid ? 'bg-brand' : 'bg-white/15'}`}
          >
            {busy ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text className="text-white font-bold text-base">Continuar</Text>
            )}
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
