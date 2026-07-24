import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  KeyboardTypeOptions,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '../../src/context/AuthContext';

export default function PerfilScreen() {
  const { logOut } = useAuth();
  const [firstName, setFirstName] = useState('Martín');
  const [lastName, setLastName] = useState('Coimbra');
  const [email, setEmail] = useState('mcoimbra888@gmail.com');
  const [description, setDescription] = useState(
    'Miembro del Centro Cristiano del Cordón.',
  );
  const [isEditing, setIsEditing] = useState(false);

  const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      <View className="flex-row items-center justify-between px-4 py-3">
        <Text className="text-xl font-bold text-stone-900">Mi perfil</Text>
        <Pressable hitSlop={8} onPress={() => setIsEditing((v) => !v)}>
          <Text className="text-sm font-medium text-orange-600">
            {isEditing ? 'Listo' : 'Editar'}
          </Text>
        </Pressable>
      </View>

      <ScrollView className="flex-1 px-4" contentContainerStyle={{ gap: 24, paddingBottom: 32 }}>
        <View className="items-center gap-3 pt-2">
          <View className="relative">
            <View className="h-24 w-24 items-center justify-center rounded-full bg-orange-100">
              <Text className="text-2xl font-semibold text-orange-700">{initials}</Text>
            </View>
            <View className="absolute -bottom-1 -right-1 h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-stone-200">
              <Ionicons name="camera" size={16} color="#78716c" />
            </View>
          </View>
          {!isEditing && (
            <View className="items-center">
              <Text className="text-lg font-semibold text-stone-900">
                {firstName} {lastName}
              </Text>
              <Text className="text-sm text-stone-500">{email}</Text>
            </View>
          )}
        </View>

        <View className="gap-4">
          <Field
            label="Nombre"
            value={firstName}
            onChangeText={setFirstName}
            editable={isEditing}
          />
          <Field
            label="Apellido"
            value={lastName}
            onChangeText={setLastName}
            editable={isEditing}
          />
          <Field
            label="Correo electrónico"
            value={email}
            onChangeText={setEmail}
            editable={isEditing}
            keyboardType="email-address"
          />
          <Field
            label="Descripción"
            value={description}
            onChangeText={setDescription}
            editable={isEditing}
            multiline
          />
        </View>

        <Pressable
          onPress={logOut}
          className="flex-row items-center justify-center gap-2 rounded-xl border border-stone-200 py-3"
        >
          <Ionicons name="log-out-outline" size={18} color="#78716c" />
          <Text className="text-sm font-medium text-stone-600">Cerrar sesión</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

function Field({
  label,
  value,
  onChangeText,
  editable,
  multiline,
  keyboardType,
}: {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  editable: boolean;
  multiline?: boolean;
  keyboardType?: KeyboardTypeOptions;
}) {
  return (
    <View className="gap-1.5">
      <Text className="text-sm font-medium text-stone-500">{label}</Text>
      {editable ? (
        <TextInput
          value={value}
          onChangeText={onChangeText}
          multiline={multiline}
          keyboardType={keyboardType}
          textAlignVertical={multiline ? 'top' : 'center'}
          className={`rounded-xl border border-stone-200 px-3 py-2.5 text-base text-stone-900 ${
            multiline ? 'h-24' : ''
          }`}
        />
      ) : (
        <Text className="text-base text-stone-900">{value}</Text>
      )}
    </View>
  );
}
