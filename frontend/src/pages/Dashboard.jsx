import BackendStatus from "../components/BackendStatus";

function Dashboard() {
    return (
        <div className="max-w-6xl mx-auto p-8">

            <h1 className="text-3xl font-bold mb-2">
                Career Dashboard
            </h1>

            <p className="text-gray-500 mb-8">
                Preview your career preparation tools.
            </p>

            <BackendStatus />
            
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
                </div>

            </div>
        </div>
    );
}

export default Dashboard;