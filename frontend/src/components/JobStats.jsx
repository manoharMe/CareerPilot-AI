import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";


const statusItems = [
    {
        key: "saved",
        label: "Saved",
        color: "bg-gray-100 text-gray-700"
    },
    {
        key: "applied",
        label: "Applied",
        color: "bg-blue-100 text-blue-700"
    },
    {
        key: "interview",
        label: "Interviews",
        color: "bg-yellow-100 text-yellow-700"
    },
    {
        key: "offer",
        label: "Offers",
        color: "bg-green-100 text-green-700"
    },
    {
        key: "rejected",
        label: "Rejected",
        color: "bg-red-100 text-red-700"
    },
    {
        key: "withdrawn",
        label: "Withdrawn",
        color: "bg-slate-100 text-slate-700"
    }
];


function JobStats() {

    const { protectedRequest } = useAuth();

    const [stats, setStats] = useState(null);
    const [error, setError] = useState("");
    const [attempt, setAttempt] = useState(0);


    useEffect(() => {

        const controller = new AbortController();

        async function fetchStats() {

            try {

                const response = await protectedRequest({
                    method: "GET",
                    url: "jobs/stats/",
                    signal: controller.signal
                });

                if (!controller.signal.aborted) {
                    setStats(response.data);
                }

            } catch {

                if (!controller.signal.aborted) {
                    setError("Unable to load job statistics.");
                }
            }
        }

        fetchStats();

        return () => controller.abort();

    }, [protectedRequest, attempt]);


    if (error) {

        return (
            <div className="bg-red-50 text-red-700 p-5 rounded-lg mb-8">

                <p>{error}</p>

                <button
                    onClick={() => {
                        setError("");
                        setStats(null);
                        setAttempt(previous => previous + 1);
                    }}
                    className="underline mt-2"
                >
                    Try again
                </button>

            </div>
        );
    }


    if (!stats) {

        return (
            <p className="text-gray-500 mb-8">
                Loading dashboard statistics...
            </p>
        );
    }


    return (

        <section className="mb-10">

            <h2 className="text-2xl font-bold mb-5">
                Application Overview
            </h2>

            <div className="bg-indigo-600 text-white rounded-xl p-6 mb-5">

                <p className="text-indigo-100">
                    Total Tracked Applications
                </p>

                <h3 className="text-4xl font-bold mt-2">
                    {stats.total}
                </h3>

            </div>


            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">

                {statusItems.map(item => (

                    <div
                        key={item.key}
                        className={`rounded-xl p-5 ${item.color}`}
                    >

                        <p className="font-medium">
                            {item.label}
                        </p>

                        <h3 className="text-3xl font-bold mt-2">
                            {stats[item.key]}
                        </h3>

                    </div>

                ))}

            </div>

        </section>

    );
}

export default JobStats;