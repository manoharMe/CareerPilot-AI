import BackendStatus from "../components/BackendStatus";
import JobStats from "../components/JobStats";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router";

function Dashboard() {
    const { user } = useAuth();
    return (
        <div className="max-w-6xl mx-auto p-8">

            <h1 className="text-3xl font-bold mb-2">
                Career Dashboard
            </h1>

            <p className="text-gray-500 mb-8">
                Preview your career preparation tools.
            </p>
            
            {user && (

                <div className="bg-indigo-50 rounded-xl p-5 mb-6">

                    <h2 className="text-xl font-bold">
                        Welcome, {user.first_name || user.email}!
                    </h2>

                    <p className="text-gray-600 mt-2">
                        {user.email}
                    </p>

                </div>

            )}

            <BackendStatus />

            <JobStats />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                <div className="bg-white p-6 rounded-xl shadow">
                    <h2 className="text-xl font-bold mb-3">
                        Resume Analyzer
                    </h2>
                    <p className="text-gray-500">
                        Analyze your resume using artificial intelligence.
                    </p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow">
                    <h2 className="text-xl font-bold mb-3">
                        Mock Interview
                    </h2>
                    <p className="text-gray-500">
                        Practice role-specific interview questions.
                    </p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow">
                    <h2 className="text-xl font-bold mb-3">
                        Job Tracker
                    </h2>
                    <p className="text-gray-500">
                        Manage and track your job applications.
                    </p>
                    <Link
                        to="/jobs"
                        className="inline-block mt-4 bg-indigo-600 text-white px-4 py-2 rounded-lg">
                        Open Job Tracker
                    </Link>
                </div>

            </div>
        </div>
    );
}

export default Dashboard;