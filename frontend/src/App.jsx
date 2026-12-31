import { Routes, Route } from "react-router";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import About from "./pages/About";
import Profile from "./pages/Profile";
import JobTracker from "./pages/JobTracker";

function App() {

    return (

        <>

            <Navbar />

            <Routes>

                <Route
                    path="/"
                    element={<Home />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/profile"
                    element={
                        <ProtectedRoute>
                            <Profile />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/about"
                    element={<About />}
                />

                <Route
                    path="/jobs"
                    element={
                        <ProtectedRoute>
                            <JobTracker />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="*"
                    element={
                        <h1 className="p-8">
                            404 - Page Not Found
                        </h1>
                    }
                />

            </Routes>

        </>
    );
}

export default App;