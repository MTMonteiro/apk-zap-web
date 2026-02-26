import React, { createContext, useContext, useState } from 'react';

interface WebViewManagerContextType {
    /** ID da sessão atualmente visível (null = nenhuma) */
    activeSessionId: string | null;
    openSession: (id: string) => void;
    closeSession: () => void;
}

const WebViewManagerContext = createContext<WebViewManagerContextType>({
    activeSessionId: null,
    openSession: () => { },
    closeSession: () => { },
});

export function WebViewManagerProvider({ children }: { children: React.ReactNode }) {
    const [activeSessionId, setActiveSessionId] = useState<string | null>(null);

    return (
        <WebViewManagerContext.Provider
            value={{
                activeSessionId,
                openSession: (id) => setActiveSessionId(id),
                closeSession: () => setActiveSessionId(null),
            }}
        >
            {children}
        </WebViewManagerContext.Provider>
    );
}

export const useWebViewManager = () => useContext(WebViewManagerContext);
