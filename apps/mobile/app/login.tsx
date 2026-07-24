import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '../src/context/AuthContext';

export default function LoginScreen() {
  const { logIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleSubmit() {
    logIn();
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        className="flex-1 px-6"
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', gap: 32, paddingVertical: 32 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="items-center gap-3">
          <View className="h-16 w-16 items-center justify-center rounded-full bg-orange-600">
            <Ionicons name="add" size={28} color="white" />
          </View>
          <View className="items-center">
            <Text className="text-2xl font-bold text-stone-900">Centro Cristiano</Text>
            <Text className="text-2xl font-bold text-stone-900">del Cordón</Text>
          </View>
        </View>

        <View className="gap-4">
          <View className="gap-1.5">
            <Text className="text-sm font-medium text-stone-700">Correo electrónico</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="tucorreo@ccc.com"
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              className="rounded-xl border border-stone-200 px-3 py-3 text-base text-stone-900"
            />
          </View>

          <View className="gap-1.5">
            <View className="flex-row items-center justify-between">
              <Text className="text-sm font-medium text-stone-700">Contraseña</Text>
              <Pressable hitSlop={8}>
                <Text className="text-xs font-medium text-stone-500">¿Olvidaste tu contraseña?</Text>
              </Pressable>
            </View>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="••••••••"
              secureTextEntry
              autoComplete="current-password"
              className="rounded-xl border border-stone-200 px-3 py-3 text-base text-stone-900"
            />
          </View>

          <Pressable
            onPress={handleSubmit}
            className="mt-2 items-center rounded-xl bg-orange-600 py-3.5"
          >
            <Text className="text-base font-semibold text-white">Iniciar sesión</Text>
          </Pressable>
        </View>

        <View className="flex-row items-center gap-3">
          <View className="h-px flex-1 bg-stone-200" />
          <Text className="text-xs font-medium uppercase tracking-wide text-stone-400">o</Text>
          <View className="h-px flex-1 bg-stone-200" />
        </View>

        <View className="flex-row items-center justify-center gap-3 rounded-xl border border-stone-200 py-3.5 opacity-50">
          <Ionicons name="logo-google" size={18} color="#78716c" />
          <Text className="text-sm font-medium text-stone-400">Continuar con Google</Text>
          <View className="rounded-full bg-stone-100 px-2 py-0.5">
            <Text className="text-[10px] font-semibold text-stone-500">Próximamente</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
