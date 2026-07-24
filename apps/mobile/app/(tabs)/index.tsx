import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FeedCard } from '../../src/components/FeedCard';
import { Header } from '../../src/components/Header';
import { SectionHeader } from '../../src/components/SectionHeader';
import { SideMenu } from '../../src/components/SideMenu';
import { mockFeed } from '../../src/data/mockFeed';

export default function HomeScreen() {
  const [featured, ...rest] = mockFeed;
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      <Header onMenuPress={() => setIsMenuOpen(true)} />
      <SideMenu visible={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <ScrollView className="flex-1">
        <View className="gap-3 pb-6">
          <SectionHeader title="Novedades" actionLabel="Ver todas" />

          <View className="px-4">
            <FeedCard post={featured} variant="featured" />
          </View>

          <View className="gap-3 px-4">
            {rest.map((post) => (
              <FeedCard key={post.id} post={post} variant="compact" />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
