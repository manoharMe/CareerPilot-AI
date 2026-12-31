import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

function Navbar() {

    const navigate = useNavigate();

    const { user, isAuthenticated, logout } = useAuth();

    const [notice, setNotice] = useState("");

    async function handleLogout() {

        setNotice("");

        const result = logout();

        navigate("/login", {
            replace: true
        });

        const revoked = await result;

        if (!revoked) {
            setNotice(
                "Signed out locally. Server token revocation could not be confirmed."
            );
        }
    }

    return (

        <>

            <nav className="bg-slate-900 text-white px-8 py-4 flex flex-wrap items-center justify-between gap-4">

                <Link to="/" className="text-2xl font-bold">
                    CareerPilot AI
                </Link>

                <div className="flex flex-wrap gap-6 items-center">

                    <Link to="/">Home</Link>

                    <Link to="/about">About</Link>

                    {isAuthenticated ? (

                        <>

                            <Link to="/dashboard">
                                Dashboard
                            </Link>

                            <Link to="/profile">
                                Profile
                            </Link>

                            <Link to="/jobs">
                                Job Tracker
                            </Link>

                            <span>
                                Hi, {user.first_name || user.email}
                            </span>

                            <button
                                onClick={handleLogout}
                                className="bg-red-600 px-5 py-2 rounded-lg hover:bg-red-700"
                            >
                                Logout
                            </button>

                        </>

                    ) : (

                        <Link
                            to="/login"
                            className="bg-indigo-600 px-5 py-2 rounded-lg hover:bg-indigo-700"
                        >
                            Login
                        </Link>

                    )}

                </div>

            </nav>

            {notice && (
                <p
                    role="status"
                    className="bg-yellow-50 text-yellow-800 px-6 py-3"
                >
                    {notice}
                </p>
            )}

        </>
    );
}

export default Navbar;