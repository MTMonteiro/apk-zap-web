import React, { createContext, ReactNode, useContext, useState } from 'react';

export type Session = {
    id: string;
    name: string;
    status: 'Active' | 'Inactive';
    lastUsed: string;
    avatar: string; // We'll just use a placeholder string or a generic default avatar
};

type SessionContextType = {
    sessions: Session[];
    addSession: (name: string) => void;
    removeSession: (id: string) => void;
};

// Start without mock data so each session the user creates is real
const initialSessions: Session[] = [];

const SessionContext = createContext<SessionContextType | undefined>(undefined);

export function SessionProvider({ children }: { children: ReactNode }) {
    const [sessions, setSessions] = useState<Session[]>(initialSessions);

    const addSession = (name: string) => {
        const newSession: Session = {
            id: Date.now().toString(),
            name,
            status: 'Active',
            lastUsed: 'agora mesmo',
            // Default avatar image placeholder
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=059669&color=fff`,
        };
        setSessions((prev) => [newSession, ...prev]);
    };

    const removeSession = (id: string) => {
        setSessions((prev) => prev.filter((s) => s.id !== id));
    };

    return (
        <SessionContext.Provider value={{ sessions, addSession, removeSession }}>
            {children}
        </SessionContext.Provider>
    );
}

export function useSessions() {
    const context = useContext(SessionContext);
    if (context === undefined) {
        throw new Error('useSessions must be used within a SessionProvider');
    }
    return context;
}
