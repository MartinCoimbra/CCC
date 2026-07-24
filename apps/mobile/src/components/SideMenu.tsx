import { Ionicons } from '@expo/vector-icons';
import { usePathname, useRouter } from 'expo-router';
import { Modal, Pressable, Text, View } from 'react-native';

import { useAuth } from '../context/AuthContext';

const MENU_ITEMS = [
  { href: '/', label: 'Inicio', icon: 'home' as const },
  { href: '/calendario', label: 'Calendario', icon: 'calendar' as const },
  { href: '/dar', label: 'Dar', icon: 'heart' as const },
  { href: '/perfil', label: 'Mi perfil', icon: 'person' as const },
];

export function SideMenu({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const router = useRouter();
  const pathname = usePathname();
  const { logOut } = useAuth();

  function goTo(href: string) {
    onClose();
    router.push(href as Parameters<typeof router.push>[0]);
  }

  function handleLogOut() {
    onClose();
    logOut();
  }

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View className="flex-1 flex-row">
        <View className="w-72 gap-1 bg-white px-4 pb-8" style={{ paddingTop: 56 }}>
          <View className="flex-row items-center justify-between px-2">
            <View>
              <Text className="text-xs font-semibold uppercase tracking-widest text-stone-400">
                Centro Cristiano
              </Text>
              <Text className="text-xl font-bold text-stone-900">del Cordón</Text>
            </View>
            <Pressable hitSlop={8} onPress={onClose}>
              <Ionicons name="close" size={22} color="#1c1917" />
            </Pressable>
          </View>

          <View className="mt-8 flex-1 gap-1">
            {MENU_ITEMS.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Pressable
                  key={item.href}
                  onPress={() => goTo(item.href)}
                  className={`flex-row items-center gap-3 rounded-xl px-3 py-3 ${
                    isActive ? 'bg-orange-600' : ''
                  }`}
                >
                  <Ionicons name={item.icon} size={18} color={isActive ? 'white' : '#57534e'} />
                  <Text
                    className={`text-base font-medium ${
                      isActive ? 'text-white' : 'text-stone-700'
                    }`}
                  >
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Pressable
            onPress={handleLogOut}
            className="flex-row items-center gap-3 rounded-xl px-3 py-3"
          >
            <Ionicons name="log-out-outline" size={18} color="#78716c" />
            <Text className="text-base font-medium text-stone-600">Cerrar sesión</Text>
          </Pressable>
        </View>

        <Pressable className="flex-1 bg-black/40" onPress={onClose} />
      </View>
    </Modal>
  );
}
