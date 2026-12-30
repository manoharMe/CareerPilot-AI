import { useState, useRef, useCallback } from "react";
import { AuthContext } from "./AuthContext";
import api from "../services/api";

function AuthProvider({ children }) {

    const [session, setSession] = useState(null);

    const sessionRef = useRef(null);
    const refreshRef = useRef(null);

    // Update authentication information
    const updateSession = useCallback((newSession) => {

        sessionRef.current = newSession;
        setSession(newSession);

    }, []);


    // Google login
    async function loginWithGoogle(credential) {

        const response = await api.post(
            "auth/google/",
            { credential },
            { timeout: 30000 }
        );

        const data = response.data;

        if (!data.access || !data.refresh || !data.user) {
            throw new Error("Invalid authentication response");
        }

        updateSession({
            id: Symbol("session"),
            access: data.access,
            refresh: data.refresh,
            user: data.user
        });

        return data.user;
    }


    // Refresh expired tokens
    const refreshSession = useCallback(async (previousSession) => {

        const current = sessionRef.current;

        if (!current || current.id !== previousSession.id) {
            throw new Error("Session has ended");
        }

        // Another request may have already refreshed the token
        if (current.access !== previousSession.access) {
            return current;
        }

        // Reuse an existing refresh request
        if (refreshRef.current?.id === current.id) {
            return refreshRef.current.promise;
        }

        const promise = api.post("auth/refresh/", {
            refresh: current.refresh
        })
        .then(({ data }) => {

            if (!data.access || !data.refresh) {
                throw new Error("Invalid refresh response");
            }

            const updatedSession = {
                ...current,
                access: data.access,
                refresh: data.refresh
            };

            if (sessionRef.current?.id === current.id) {
                updateSession(updatedSession);
            }

            return updatedSession;

        })
        .catch((error) => {

            if (sessionRef.current?.id === current.id) {
                updateSession(null);
            }

            throw error;
        });

        const refreshRequest = {
            id: current.id,
            promise: promise
        };

        refreshRef.current = refreshRequest;

        try {

            return await promise;

        } finally {

            if (refreshRef.current === refreshRequest) {
                refreshRef.current = null;
            }
        }

    }, [updateSession]);


    // Make authenticated API requests
    const protectedRequest = useCallback(async (config) => {

        const current = sessionRef.current;

        if (!current) {
            throw new Error("Please log in first");
        }

        function sendRequest(accessToken) {

            return api.request({
                ...config,

                headers: {
                    ...config.headers,
                    Authorization: `Bearer ${accessToken}`
                }
            });
        }

        try {

            return await sendRequest(current.access);

        } catch (error) {

            if (
                error.response?.status !== 401 ||
                config.signal?.aborted
            ) {
                throw error;
            }

            const updatedSession = await refreshSession(current);

            if (sessionRef.current?.id !== current.id) {
                throw new Error("Session has ended");
            }

            // Retry the original request once
            try {

                return await sendRequest(updatedSession.access);

            } catch (retryError) {

                if (
                    retryError.response?.status === 401 &&
                    sessionRef.current?.id === current.id
                ) {
                    updateSession(null);
                }

                throw retryError;
            }
        }

    }, [refreshSession, updateSession]);


    // Logout
    async function logout() {

        const current = sessionRef.current;
        const pendingRefresh = refreshRef.current;

        updateSession(null);

        if (!current) {
            return true;
        }

        let refreshToken = current.refresh;

        // Obtain the rotated token if refresh is in progress
        if (pendingRefresh?.id === current.id) {

            try {
                const updated = await pendingRefresh.promise;
                refreshToken = updated.refresh;
            } catch {
                // Attempt to blacklist the previous token
            }
        }

        try {

            await api.post("auth/logout/", {
                refresh: refreshToken
            });

            return true;

        } catch {

            return false;
        }
    }


    return (

        <AuthContext.Provider
            value={{
                session,
                user: session?.user ?? null,
                isAuthenticated: Boolean(session?.access),
                loginWithGoogle,
                protectedRequest,
                logout
            }}
        >

            {children}

        </AuthContext.Provider>
    );
}

export default AuthProvider;