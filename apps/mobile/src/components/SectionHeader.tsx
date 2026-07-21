import { Pressable, Text, View } from 'react-native';

export function SectionHeader({
  title,
  actionLabel,
  onActionPress,
}: {
  title: string;
  actionLabel?: string;
  onActionPress?: () => void;
}) {
  return (
    <View className="flex-row items-center justify-between px-4 py-2">
      <Text className="text-xl font-bold text-stone-900">{title}</Text>
      {actionLabel ? (
        <Pressable hitSlop={8} onPress={onActionPress}>
          <Text className="text-sm font-medium text-orange-600">{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
