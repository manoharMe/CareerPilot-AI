import { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { useNavigate, Navigate } from "react-router";
import { useAuth } from "../context/AuthContext";

function Login() {

    const navigate = useNavigate();

    const { loginWithGoogle, isAuthenticated } = useAuth();

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleGoogleSuccess(credentialResponse) {

        setError("");
        setLoading(true);

        try {

            if (!credentialResponse.credential) {
                throw new Error("Google credential was not received");
            }

            await loginWithGoogle(
                credentialResponse.credential
            );

            navigate("/dashboard", {
                replace: true
            });

        } catch (error) {

            setError(
                error.response?.data?.error ||
                "Login failed. Please try again."
            );

        } finally {

            setLoading(false);

        }
    }

    if (isAuthenticated) {
        return <Navigate to="/dashboard" replace />;
    }

    return (

        <div className="min-h-[80vh] flex items-center justify-center p-6">

            <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md text-center">

                <h1 className="text-3xl font-bold mb-4">
                    Welcome Back
                </h1>

                <p className="text-gray-500 mb-8">
                    Sign in to continue your career journey.
                </p>

                <div className="flex justify-center">

                    {loading ? (

                        <p className="text-indigo-600">
                            Signing in...
                        </p>

                    ) : (

                        <GoogleLogin
                            onSuccess={handleGoogleSuccess}
                            onError={() => setError("Google login failed")}
                            text="continue_with"
                            theme="outline"
                            size="large"
                        />

                    )}

                </div>

                {error && (

                    <p className="text-red-600 mt-4">
                        {error}
                    </p>

                )}

            </div>

        </div>

    );
}

export default Login;