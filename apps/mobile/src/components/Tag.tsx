import { Text, View } from 'react-native';

import type { FeedTag } from '../data/mockFeed';

const TAG_STYLES: Record<FeedTag, { bg: string; text: string }> = {
  'Evento general': { bg: 'bg-amber-100', text: 'text-amber-800' },
  Reunión: { bg: 'bg-sky-100', text: 'text-sky-700' },
  Jóvenes: { bg: 'bg-orange-100', text: 'text-orange-700' },
};

export function Tag({ label }: { label: FeedTag }) {
  const style = TAG_STYLES[label];

  return (
    <View className={`self-start rounded-full px-3 py-1 ${style.bg}`}>
      <Text className={`text-xs font-medium ${style.text}`}>{label}</Text>
    </View>
  );
}
