import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, type } from '../../styles/theme';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: colors.navy,
      tabBarInactiveTintColor: colors.inkFaint,
      headerStyle: { backgroundColor: colors.cream },
      headerTintColor: colors.ink,
      headerShadowVisible: false,
      tabBarStyle: { backgroundColor: colors.card, borderTopColor: colors.line, borderTopWidth: 1, height: 62, paddingTop: 6, paddingBottom: 7 },
      tabBarLabelStyle: { fontSize: 11, marginTop: 1, ...type.bodyBold },
    }}>
      <Tabs.Screen name="index" options={{ title: 'Home', headerShown: false, tabBarIcon: ({ color, size, focused }) => <Ionicons name={focused ? 'home' : 'home-outline'} size={size} color={color} /> }} />
      <Tabs.Screen name="calendar" options={{ title: 'Calendar', headerShown: false, tabBarIcon: ({ color, size, focused }) => <Ionicons name={focused ? 'calendar' : 'calendar-outline'} size={size} color={color} /> }} />
      <Tabs.Screen name="together" options={{ title: 'Together', headerShown: false, tabBarIcon: ({ color, size, focused }) => <Ionicons name={focused ? 'heart' : 'heart-outline'} size={size} color={color} /> }} />
      <Tabs.Screen name="more" options={{ title: 'More', headerShown: false, tabBarIcon: ({ color, size, focused }) => <Ionicons name={focused ? 'menu' : 'menu-outline'} size={size} color={color} /> }} />
    </Tabs>
  );
}