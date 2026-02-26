import { Tokens } from '@/constants/Tokens';
import { useSessions } from '@/contexts/SessionContext';
import { useWebViewManager } from '@/contexts/WebViewManagerContext';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function DashboardScreen() {
  const router = useRouter();
  const { sessions, removeSession } = useSessions();
  const { openSession } = useWebViewManager();

  const handleRemove = (id: string, name: string) => {
    Alert.alert(
      'Remover Sessão',
      `Tem certeza que deseja remover "${name}"?\n\nO WhatsApp Web precisará escanear o QR novamente.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Remover',
          style: 'destructive',
          onPress: () => removeSession(id),
        },
      ]
    );
  };

  const avatarUrl = (name: string) =>
    `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=059669&color=fff&size=128`;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Ionicons name="flash" size={24} color={Tokens.colors['action-primary']} />
        </View>
        <Text style={styles.headerTitle}>Zap-Scan</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push('/modal')}
        >
          <Ionicons name="add" size={24} color={Tokens.colors['text-on-brand']} />
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Conexões Ativas</Text>
          <Text style={styles.sectionCount}>{sessions.length}</Text>
        </View>

        {sessions.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="phone-portrait-outline" size={64} color={Tokens.colors['text-muted']} />
            <Text style={styles.emptyTitle}>Nenhuma sessão</Text>
            <Text style={styles.emptySubtitle}>
              Toque em "+" para adicionar uma conexão do WhatsApp.
            </Text>
            <TouchableOpacity
              style={styles.emptyButton}
              onPress={() => router.push('/modal')}
            >
              <Text style={styles.emptyButtonText}>Adicionar Conexão</Text>
            </TouchableOpacity>
          </View>
        )}

        {sessions.map((session) => (
          <View key={session.id} style={styles.card}>
            <View style={styles.avatarContainer}>
              <Image source={{ uri: avatarUrl(session.name) }} style={styles.avatar} />
              <View style={[styles.statusIndicator, { backgroundColor: Tokens.colors['status-success'] }]} />
            </View>

            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{session.name}</Text>
              <Text style={styles.cardSubtitle}>
                <Text style={{ color: Tokens.colors['status-success'] }}>●</Text>
                {' '}Pronto
              </Text>
            </View>

            <View style={styles.actionsContainer}>
              {/* openSession() mostra a WebView persistente sem navegar */}
              <TouchableOpacity
                style={styles.openButton}
                onPress={() => openSession(session.id)}
              >
                <Text style={styles.openButtonText}>Abrir</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => handleRemove(session.id, session.name)}
              >
                <Ionicons name="trash-outline" size={18} color={Tokens.colors['status-error']} />
              </TouchableOpacity>
            </View>
          </View>
        ))}

        <View style={styles.infoBox}>
          <Ionicons name="information-circle-outline" size={20} color={Tokens.colors['action-primary']} />
          <Text style={styles.infoText}>
            As sessões ficam ativas em memória. Ao voltar do WhatsApp, a sessão continuará exatamente onde parou.
          </Text>
        </View>

        <View style={{ height: Tokens.spacing['space-20'] }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Tokens.colors['surface-page'],
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Tokens.spacing['space-4'],
    backgroundColor: Tokens.colors['surface-page'],
    borderBottomWidth: 1,
    borderBottomColor: Tokens.colors['border-subtle'],
    paddingTop: 60,
  },
  logoContainer: {
    width: 40,
    height: 40,
    borderRadius: Tokens.radius['radius-md'],
    backgroundColor: Tokens.colors['surface-subtle'],
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    flex: 1,
    marginLeft: Tokens.spacing['space-3'],
    fontSize: Tokens.typography.sizes['text-lg'],
    fontWeight: Tokens.typography.weights['font-bold'],
    color: Tokens.colors['text-primary'],
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: Tokens.radius['radius-full'],
    backgroundColor: Tokens.colors['action-primary'],
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Content
  content: { flex: 1 },
  contentContainer: {
    padding: Tokens.spacing['space-4'],
    gap: Tokens.spacing['space-3'],
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Tokens.spacing['space-1'],
  },
  sectionTitle: {
    fontSize: Tokens.typography.sizes['text-base'],
    fontWeight: Tokens.typography.weights['font-semibold'],
    color: Tokens.colors['text-primary'],
  },
  sectionCount: {
    fontSize: Tokens.typography.sizes['text-sm'],
    fontWeight: Tokens.typography.weights['font-bold'],
    color: Tokens.colors['text-on-brand'],
    backgroundColor: Tokens.colors['action-primary'],
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: Tokens.radius['radius-full'],
    overflow: 'hidden',
  },

  // Empty State
  emptyState: {
    alignItems: 'center',
    paddingVertical: Tokens.spacing['space-16'],
    gap: Tokens.spacing['space-3'],
  },
  emptyTitle: {
    fontSize: Tokens.typography.sizes['text-xl'],
    fontWeight: Tokens.typography.weights['font-semibold'],
    color: Tokens.colors['text-primary'],
  },
  emptySubtitle: {
    fontSize: Tokens.typography.sizes['text-sm'],
    color: Tokens.colors['text-secondary'],
    textAlign: 'center',
    maxWidth: 260,
  },
  emptyButton: {
    marginTop: Tokens.spacing['space-2'],
    backgroundColor: Tokens.colors['action-primary'],
    paddingHorizontal: Tokens.spacing['space-6'],
    paddingVertical: Tokens.spacing['space-3'],
    borderRadius: Tokens.radius['radius-md'],
  },
  emptyButtonText: {
    color: Tokens.colors['text-on-brand'],
    fontWeight: Tokens.typography.weights['font-semibold'],
    fontSize: Tokens.typography.sizes['text-sm'],
  },

  // Card
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Tokens.colors['surface-card'],
    borderRadius: Tokens.radius['radius-xl'],
    padding: Tokens.spacing['space-4'],
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    gap: Tokens.spacing['space-3'],
  },
  avatarContainer: { position: 'relative' },
  avatar: { width: 48, height: 48, borderRadius: 24 },
  statusIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 13,
    height: 13,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: Tokens.colors['surface-card'],
  },
  cardContent: { flex: 1 },
  cardTitle: {
    fontSize: Tokens.typography.sizes['text-base'],
    fontWeight: Tokens.typography.weights['font-semibold'],
    color: Tokens.colors['text-primary'],
  },
  cardSubtitle: {
    fontSize: Tokens.typography.sizes['text-sm'],
    color: Tokens.colors['text-secondary'],
    marginTop: 2,
  },

  // Actions
  actionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Tokens.spacing['space-2'],
  },
  openButton: {
    backgroundColor: Tokens.colors['action-primary'],
    paddingHorizontal: Tokens.spacing['space-4'],
    paddingVertical: Tokens.spacing['space-2'],
    borderRadius: Tokens.radius['radius-md'],
  },
  openButtonText: {
    color: Tokens.colors['text-on-brand'],
    fontSize: Tokens.typography.sizes['text-sm'],
    fontWeight: Tokens.typography.weights['font-semibold'],
  },
  removeButton: {
    padding: Tokens.spacing['space-2'],
  },

  // Info Box
  infoBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Tokens.spacing['space-2'],
    backgroundColor: Tokens.colors['surface-subtle'],
    borderRadius: Tokens.radius['radius-lg'],
    padding: Tokens.spacing['space-4'],
    marginTop: Tokens.spacing['space-2'],
  },
  infoText: {
    flex: 1,
    fontSize: Tokens.typography.sizes['text-sm'],
    color: Tokens.colors['text-secondary'],
    lineHeight: 20,
  },
});
