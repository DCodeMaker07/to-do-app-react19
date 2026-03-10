import { supabase } from "@/lib/supabase"
import type { Session, User } from "@supabase/supabase-js"
import { createContext, useContext, useEffect, useState } from "react"

type AuthContextType = {
    session: Session | null
    user: User | null
    loading: boolean
    signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {

    const [session, setSession] = useState<Session | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
      
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
            setLoading(false);
        });

        // Listener
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            (_event, session) => {
                setSession(session);
            }
        )

        return () => subscription.unsubscribe();
      
    }, []);
    
    async function signOut() {
        await supabase.auth.signOut();
        setSession(null);
    }

    return (
        <AuthContext
            value= {{
                session,
                user: session?.user ?? null,
                loading,
                signOut,
            }}
        >
            { children }
        </AuthContext>
    )

}

export function useAuth() {

    const context = useContext(AuthContext);

    if (!context) throw new Error('useAuth should be use inside AuthProvider');

    return context;

}