import { useState } from "react";
import { AuthContext } from "./AuthContext";
import api from "../services/api";

function AuthProvider({ children }) {

    const [session, setSession] = useState(null);

    async function loginWithGoogle(credential) {

        const response = await api.post(
            "auth/google/",
            {
                credential: credential
            },
            {
                timeout: 30000
            }
        );

        const data = response.data;

        if (!data.access || !data.refresh || !data.user) {
            throw new Error("Invalid authentication response");
        }

        setSession({
            access: data.access,
            refresh: data.refresh,
            user: data.user
        });

        return data.user;
    }

    return (
        <AuthContext.Provider
            value={{
                session,
                user: session?.user ?? null,
                isAuthenticated: Boolean(session?.access),
                loginWithGoogle
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;