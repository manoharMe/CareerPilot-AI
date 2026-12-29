import { useState, useEffect } from "react";
import api from "../services/api";

function BackendStatus() {

    const [message, setMessage] = useState("");
    const [status, setStatus] = useState("loading");

    useEffect(() => {

        const controller = new AbortController();

        async function checkBackend() {

            try {

                const response = await api.get("health/", {
                    signal: controller.signal
                });

                if (!controller.signal.aborted) {
                    setMessage(response.data.message);
                    setStatus("connected");
                }

            } catch (error) {

                if (!controller.signal.aborted) {
                    console.error(error);
                    setMessage("Unable to connect to Django backend");
                    setStatus("error");
                }

            }

        }

        checkBackend();

        return () => controller.abort();

    }, []);

    return (
        <div className="bg-white p-5 rounded-xl shadow mb-8">

            {status === "loading" && (
                <p className="text-yellow-600">
                    Connecting to backend...
                </p>
            )}

            {status === "connected" && (
                <div>
                    <p className="text-green-600 font-bold">
                        Backend Connected Successfully
                    </p>

                    <p className="text-gray-600 mt-2">
                        {message}
                    </p>
                </div>
            )}

            {status === "error" && (
                <p className="text-red-600">
                    {message}
                </p>
            )}

        </div>
    );
}

export default BackendStatus;