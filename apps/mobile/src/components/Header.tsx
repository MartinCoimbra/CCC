import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

export function Header({
  onMenuPress,
  onSearchPress,
}: {
  onMenuPress?: () => void;
  onSearchPress?: () => void;
}) {
  return (
    <View className="flex-row items-center justify-between px-4 py-3">
      <View className="flex-row items-center gap-3">
        <View className="h-9 w-9 items-center justify-center rounded-full bg-orange-600">
          <Ionicons name="add" size={18} color="white" />
        </View>
        <Text className="text-base font-semibold leading-5 text-stone-900">
          Centro Cristiano{'\n'}del Cordón
        </Text>
      </View>
      <View className="flex-row items-center gap-4">
        <Pressable hitSlop={8} onPress={onSearchPress}>
          <Ionicons name="search" size={22} color="#1c1917" />
        </Pressable>
        <Pressable hitSlop={8} onPress={onMenuPress}>
          <Ionicons name="menu" size={24} color="#1c1917" />
        </Pressable>
      </View>
    </View>
  );
}
