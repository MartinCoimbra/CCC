import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';

export function DateBadge({ date }: { date: string }) {
  return (
    <View className="flex-row items-center gap-1.5 self-start rounded-full bg-white/95 px-3 py-1.5 shadow">
      <Ionicons name="calendar-outline" size={14} color="#292524" />
      <Text className="text-xs font-semibold text-stone-800">{date}</Text>
    </View>
  );
}
