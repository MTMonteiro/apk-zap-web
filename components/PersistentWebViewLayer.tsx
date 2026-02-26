import { Tokens } from '@/constants/Tokens';
import { Session, useSessions } from '@/contexts/SessionContext';
import { useWebViewManager } from '@/contexts/WebViewManagerContext';
import { Ionicons } from '@expo/vector-icons';
import React, { useRef } from 'react';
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
const DESKTOP_UA =
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

const VIEWPORT_JS = `
(function() {
    var meta = document.createElement('meta');
    meta.name = 'viewport';
    meta.content = 'width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes';
    var head = document.getElementsByTagName('head')[0];
    if (head) head.appendChild(meta);
})(); true;
`;

/** Uma única WebView persistente para uma sessão. Nunca desmonta. */
function PersistentWebViewItem({
    session,
    visible,
    onClose,
    onDelete,
}: {
    session: Session;
    visible: boolean;
    onClose: () => void;
    onDelete: () => void;
}) {
    const webViewRef = useRef<WebView>(null);

    React.useEffect(() => {
        if (visible && Platform.OS === 'android') {
            PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.RECORD_AUDIO).catch(() => { });
        }
    }, [visible]);

    return (
        <View style={[styles.overlay, { display: visible ? 'flex' : 'none' }]}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.iconButton} onPress={onClose}>
                    <Ionicons name="arrow-back" size={24} color={Tokens.colors['text-primary']} />
                </TouchableOpacity>
                <View style={styles.headerCenter}>
                    <Text style={styles.headerTitle} numberOfLines={1}>{session.name}</Text>
                    <Text style={styles.headerSubtitle}>WHATSAPP WEB • SESSÃO PERSISTENTE</Text>
                </View>
                <View style={styles.headerRight}>
                    <TouchableOpacity style={styles.iconButton} onPress={onDelete}>
                        <Ionicons name="trash-outline" size={22} color={Tokens.colors['status-error']} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.iconButton} onPress={() => webViewRef.current?.reload()}>
                        <Ionicons name="refresh" size={22} color={Tokens.colors['text-primary']} />
                    </TouchableOpacity>
                </View>
            </View>

            {/* WebView — criada UMA VEZ e nunca destruída */}
            <WebView
                ref={webViewRef}
                source={{ uri: WA_URL }}
                userAgent={DESKTOP_UA}
                injectedJavaScript={VIEWPORT_JS}
                scalesPageToFit={true}
                bounces={false}
                incognito={false}
                sharedCookiesEnabled={true}
                cacheEnabled={true}
                mediaCapturePermissionGrantType="grant"
                allowsInlineMediaPlayback={true}
                style={styles.webview}
            />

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

/**
 * Renderiza UMA WebView por sessão cadastrada, todas persistentes no DOM.
 * Só muda qual delas está visível (display: flex/none).
 * Deve ser colocado na raiz do app, acima do Navigator.
 */
export default function PersistentWebViewLayer() {
    const { sessions, removeSession } = useSessions();
    const { activeSessionId, closeSession } = useWebViewManager();

    const handleDelete = (id: string, name: string) => {
        Alert.alert('Remover Sessão', `Remover "${name}"?`, [
            { text: 'Cancelar', style: 'cancel' },
            {
                text: 'Remover',
                style: 'destructive',
                onPress: () => {
                    removeSession(id);
                    closeSession();
                },
            },
        ]);
    };

    return (
        <>
            {sessions.map((session) => (
                <PersistentWebViewItem
                    key={session.id}
                    session={session}
                    visible={activeSessionId === session.id}
                    onClose={closeSession}
                    onDelete={() => handleDelete(session.id, session.name)}
                />
            ))}
        </>
    );
}

const styles = StyleSheet.create({
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 999,
        backgroundColor: Tokens.colors['surface-page'],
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
