import { Tokens } from '@/constants/Tokens';
import { useSessions } from '@/contexts/SessionContext';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function ModalScreen() {
  const router = useRouter();
  const { addSession } = useSessions();
  const [name, setName] = useState('');

  const handleCreate = () => {
    const trimmed = name.trim();
    if (!trimmed) {
      Alert.alert('Nome obrigatório', 'Digite um nome para identificar a conexão.');
      return;
    }
    addSession(trimmed);
    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.card}>
        <View style={styles.iconWrap}>
          <Ionicons name="phone-portrait" size={32} color={Tokens.colors['action-primary']} />
        </View>
        <Text style={styles.title}>Nova Conexão</Text>
        <Text style={styles.subtitle}>
          Dê um nome para identificar esta conta do WhatsApp.
        </Text>

        <Text style={styles.label}>Nome da conexão</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Trabalho, Pessoal..."
          placeholderTextColor={Tokens.colors['text-muted']}
          value={name}
          onChangeText={setName}
          autoFocus
          returnKeyType="done"
          onSubmitEditing={handleCreate}
          maxLength={32}
        />

        <TouchableOpacity style={styles.primaryButton} onPress={handleCreate}>
          <Ionicons name="add-circle-outline" size={20} color={Tokens.colors['text-on-brand']} />
          <Text style={styles.primaryButtonText}>Criar Conexão</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancelButton} onPress={() => router.back()}>
          <Text style={styles.cancelButtonText}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Tokens.colors['surface-page'],
    justifyContent: 'center',
    padding: Tokens.spacing['space-6'],
  },
  card: {
    backgroundColor: Tokens.colors['surface-card'],
    borderRadius: Tokens.radius['radius-xl'],
    padding: Tokens.spacing['space-6'],
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  iconWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Tokens.colors['surface-subtle'],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Tokens.spacing['space-4'],
  },
  title: {
    fontSize: Tokens.typography.sizes['text-2xl'],
    fontWeight: Tokens.typography.weights['font-bold'],
    color: Tokens.colors['text-primary'],
    marginBottom: Tokens.spacing['space-2'],
  },
  subtitle: {
    fontSize: Tokens.typography.sizes['text-sm'],
    color: Tokens.colors['text-secondary'],
    textAlign: 'center',
    marginBottom: Tokens.spacing['space-6'],
    lineHeight: 20,
  },
  label: {
    alignSelf: 'flex-start',
    fontSize: Tokens.typography.sizes['text-sm'],
    fontWeight: Tokens.typography.weights['font-medium'],
    color: Tokens.colors['text-secondary'],
    marginBottom: Tokens.spacing['space-2'],
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: Tokens.colors['border-default'],
    borderRadius: Tokens.radius['radius-sm'],
    paddingVertical: Tokens.spacing['space-3'],
    paddingHorizontal: Tokens.spacing['space-4'],
    fontSize: Tokens.typography.sizes['text-base'],
    color: Tokens.colors['text-primary'],
    backgroundColor: Tokens.colors['surface-card'],
    marginBottom: Tokens.spacing['space-6'],
  },
  primaryButton: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Tokens.spacing['space-2'],
    backgroundColor: Tokens.colors['action-primary'],
    borderRadius: Tokens.radius['radius-md'],
    paddingVertical: Tokens.spacing['space-3'],
    marginBottom: Tokens.spacing['space-3'],
  },
  primaryButtonText: {
    color: Tokens.colors['text-on-brand'],
    fontSize: Tokens.typography.sizes['text-base'],
    fontWeight: Tokens.typography.weights['font-semibold'],
  },
  cancelButton: {
    paddingVertical: Tokens.spacing['space-2'],
  },
  cancelButtonText: {
    fontSize: Tokens.typography.sizes['text-sm'],
    color: Tokens.colors['text-muted'],
  },
});
