import { Tokens } from '@/constants/Tokens';
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Tokens.colors['action-primary'],
        tabBarInactiveTintColor: Tokens.colors['text-muted'],
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Tokens.colors['surface-page'],
          borderTopColor: Tokens.colors['border-subtle'],
        }
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Sessões',
          tabBarIcon: ({ color }) => <Ionicons size={24} name="chatbubble" color={color} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Configurações',
          tabBarIcon: ({ color }) => <Ionicons size={24} name="settings" color={color} />,
        }}
      />
    </Tabs>
  );
}
