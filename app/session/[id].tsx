import { Tokens } from '@/constants/Tokens';
import { useSessions } from '@/contexts/SessionContext';
import { Ionicons } from '@expo/vector-icons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import {
    Alert,
    PermissionsAndroid,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { WebView } from 'react-native-webview';

const WA_URL = 'https://web.whatsapp.com';

// Usamos um User-Agent de Desktop para o WhatsApp Web não redirecionar
// para a página de download do app mobile.
const DESKTOP_UA =
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

// Ajuste de viewport para o WhatsApp Web renderizar corretamente em telas mobile
const VIEWPORT_JS = `
(function() {
    var meta = document.createElement('meta');
    meta.name = 'viewport';
    meta.content = 'width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes';
    var head = document.getElementsByTagName('head')[0];
    if (head) head.appendChild(meta);
})();
true;
`;

export default function SessionScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const { sessions, removeSession } = useSessions();
    const webViewRef = useRef<WebView>(null);

    const session = sessions.find((s) => s.id === id);

    // Permissão de microfone para áudios no Android
    useEffect(() => {
        if (Platform.OS === 'android') {
            PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.RECORD_AUDIO).catch(() => { });
        }
    }, []);

    if (!session) {
        return (
            <View style={[styles.container, { alignItems: 'center', justifyContent: 'center' }]}>
                <Stack.Screen options={{ headerShown: true, title: 'Sessão' }} />
                <Ionicons name="warning-outline" size={48} color={Tokens.colors['status-warning']} />
                <Text style={styles.loadingText}>Sessão não encontrada.</Text>
                <TouchableOpacity onPress={() => router.back()}>
                    <Text style={{ color: Tokens.colors['action-primary'], marginTop: 12 }}>Voltar</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const handleRefresh = () => webViewRef.current?.reload();

    const handleDelete = () => {
        Alert.alert('Remover Sessão', `Deseja remover "${session.name}"?`, [
            { text: 'Cancelar', style: 'cancel' },
            {
                text: 'Remover',
                style: 'destructive',
                onPress: () => {
                    removeSession(id);
                    router.back();
                },
            },
        ]);
    };

    return (
        <View style={styles.container}>
            <Stack.Screen options={{ headerShown: false }} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.iconButton} onPress={() => router.back()}>
                    <Ionicons name="arrow-back" size={24} color={Tokens.colors['text-primary']} />
                </TouchableOpacity>
                <View style={styles.headerCenter}>
                    <Text style={styles.headerTitle} numberOfLines={1}>{session.name}</Text>
                    <Text style={styles.headerSubtitle}>WHATSAPP WEB</Text>
                </View>
                <View style={styles.headerRight}>
                    <TouchableOpacity style={styles.iconButton} onPress={handleDelete}>
                        <Ionicons name="trash-outline" size={22} color={Tokens.colors['status-error']} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.iconButton} onPress={handleRefresh}>
                        <Ionicons name="refresh" size={22} color={Tokens.colors['text-primary']} />
                    </TouchableOpacity>
                </View>
            </View>

            {/* WebView com persistência nativa total */}
            <View style={styles.webviewContainer}>
                <WebView
                    ref={webViewRef}
                    source={{ uri: WA_URL }}
                    userAgent={DESKTOP_UA}
                    injectedJavaScript={VIEWPORT_JS}
                    scalesPageToFit={true}
                    bounces={false}
                    // ✅ Persistência nativa: cookies, localStorage e IndexedDB são mantidos
                    // pelo Android entre aberturas. O WhatsApp reconhece a sessão automaticamente.
                    incognito={false}
                    sharedCookiesEnabled={true}
                    cacheEnabled={true}
                    // Mídia
                    mediaCapturePermissionGrantType="grant"
                    allowsInlineMediaPlayback={true}
                    style={styles.webview}
                />
            </View>

            {/* Status */}
            <View style={styles.statusBar}>
                <View style={styles.statusLeft}>
                    <View style={styles.dot} />
                    <Text style={styles.statusText}>{session.name}</Text>
                </View>
                <View style={styles.statusRight}>
                    <Ionicons name="shield-checkmark" size={10} color={Tokens.colors['action-primary']} />
                    <Text style={styles.statusText}> Sessão Ativa</Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Tokens.colors['surface-page'] },
    loadingText: {
        marginTop: Tokens.spacing['space-4'],
        color: Tokens.colors['text-secondary'],
        fontSize: 14,
        textAlign: 'center',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: Tokens.spacing['space-2'],
        paddingBottom: Tokens.spacing['space-2'],
        paddingTop: 45,
        backgroundColor: Tokens.colors['surface-page'],
        borderBottomWidth: 1,
        borderBottomColor: Tokens.colors['border-subtle'],
    },
    headerCenter: {
        flex: 1,
        alignItems: 'center',
        paddingHorizontal: Tokens.spacing['space-2'],
    },
    headerRight: { flexDirection: 'row', alignItems: 'center' },
    iconButton: { padding: Tokens.spacing['space-2'] },
    headerTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: Tokens.colors['text-primary'],
    },
    headerSubtitle: {
        fontSize: 9,
        fontWeight: '500',
        color: Tokens.colors['action-primary'],
        letterSpacing: 0.8,
        marginTop: 2,
    },
    webviewContainer: { flex: 1 },
    webview: { flex: 1 },
    statusBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: Tokens.spacing['space-4'],
        paddingVertical: 4,
        backgroundColor: Tokens.colors['surface-section'],
        borderTopWidth: 1,
        borderTopColor: Tokens.colors['border-subtle'],
    },
    statusLeft: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    statusRight: { flexDirection: 'row', alignItems: 'center' },
    statusText: {
        fontSize: 10,
        color: Tokens.colors['text-muted'],
        fontWeight: '500',
    },
    dot: {
        width: 7,
        height: 7,
        borderRadius: 4,
        backgroundColor: Tokens.colors['status-success'],
    },
});
