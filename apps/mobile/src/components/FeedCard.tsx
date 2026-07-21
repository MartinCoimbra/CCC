import { Text, View } from 'react-native';

import type { FeedPost } from '../data/mockFeed';
import { BookmarkButton } from './BookmarkButton';
import { DateBadge } from './DateBadge';
import { ImagePlaceholder } from './ImagePlaceholder';
import { Tag } from './Tag';

export function FeedCard({
  post,
  variant = 'compact',
}: {
  post: FeedPost;
  variant?: 'featured' | 'compact';
}) {
  if (variant === 'featured') {
    return (
      <View className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
        <View className="relative">
          <ImagePlaceholder className="h-44 w-full" />
          <View className="absolute bottom-3 left-3">
            <DateBadge date={post.date} />
          </View>
        </View>
        <View className="gap-2 p-4">
          <Text className="text-lg font-semibold text-stone-900">{post.title}</Text>
          <Text className="text-sm text-stone-600">{post.description}</Text>
          <View className="mt-1 flex-row items-center justify-between">
            <Tag label={post.tag} />
            <BookmarkButton />
          </View>
        </View>
      </View>
    );
  }

  return (
    <View className="flex-row gap-3 rounded-2xl border border-stone-200 bg-white p-3 shadow-sm">
      <View className="relative">
        <ImagePlaceholder className="h-24 w-24 rounded-xl" />
        <View className="absolute bottom-1.5 left-1.5">
          <DateBadge date={post.date} />
        </View>
      </View>
      <View className="flex-1 justify-center gap-1">
        <Text className="text-base font-semibold text-stone-900">{post.title}</Text>
        <Text className="text-sm text-stone-600" numberOfLines={2}>
          {post.description}
        </Text>
        <View className="mt-1 flex-row items-center justify-between">
          <Tag label={post.tag} />
          <BookmarkButton />
        </View>
      </View>
    </View>
  );
}
