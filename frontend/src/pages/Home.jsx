import { Link } from "react-router";

function Home() {
    return (
        <section className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6">

            <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Your Career Starts Here
            </h1>

            <p className="text-lg text-slate-600 max-w-2xl mb-8">
                Analyze your resume, prepare for interviews
                and track your job applications with CareerPilot AI.
            </p>

            <Link
                to="/login"
                className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700"
            >
                Get Started
            </Link>

        </section>
    );
}

export default Home;