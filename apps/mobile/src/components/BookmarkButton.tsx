import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable } from 'react-native';

export function BookmarkButton() {
  const [saved, setSaved] = useState(false);

  return (
    <Pressable
      hitSlop={8}
      onPress={() => setSaved((prev) => !prev)}
      className="p-1"
    >
      <Ionicons
        name={saved ? 'bookmark' : 'bookmark-outline'}
        size={20}
        color="#57534e"
      />
    </Pressable>
  );
}
