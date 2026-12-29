function Login() {
    return (
        <div className="min-h-[80vh] flex items-center justify-center p-6">

            <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md text-center">

                <h1 className="text-3xl font-bold mb-4">
                    Welcome Back
                </h1>

                <p className="text-gray-500 mb-8">
                    Sign in to continue your career journey.
                </p>

                <button
                    disabled
                    className="border border-gray-300 rounded-lg py-3 w-full bg-gray-100 text-gray-500 cursor-not-allowed"
                >
                    Continue with Google
                </button>

                <p className="text-sm text-gray-500 mt-4">
                    Google authentication will be enabled soon.
                </p>

            </div>

        </div>
    );
}

export default Login;