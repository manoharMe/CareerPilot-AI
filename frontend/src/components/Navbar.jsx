import { Link } from "react-router";

function Navbar() {
    return (
        <nav className="bg-slate-900 text-white px-8 py-4 flex flex-wrap items-center justify-between gap-4">

            <Link to="/" className="text-2xl font-bold">
                CareerPilot AI
            </Link>

            <div className="flex gap-6 items-center">

                <Link to="/">Home</Link>

                <Link to="/dashboard">Dashboard</Link>

                <Link to="/about">About</Link>

                <Link
                    to="/login"
                    className="bg-indigo-600 px-5 py-2 rounded-lg hover:bg-indigo-700"
                >
                    Login
                </Link>

            </div>
        </nav>
    );
}

export default Navbar;