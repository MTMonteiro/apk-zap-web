import { Tokens } from '@/constants/Tokens';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Tokens.spacing['space-6'],
    backgroundColor: Tokens.colors['surface-page'],
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: Tokens.typography.sizes['text-2xl'],
    fontWeight: Tokens.typography.weights['font-bold'],
    color: Tokens.colors['text-primary'],
  },
});
