import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

export function ImagePlaceholder({ className }: { className: string }) {
  return (
    <View className={`items-center justify-center bg-stone-200 ${className}`}>
      <Ionicons name="image-outline" size={28} color="#a8a29e" />
    </View>
  );
}
