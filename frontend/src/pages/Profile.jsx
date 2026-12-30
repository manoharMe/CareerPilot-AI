import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

function Profile() {

    const { protectedRequest } = useAuth();

    const [profile, setProfile] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {

        const controller = new AbortController();

        async function fetchProfile() {

            try {

                const response = await protectedRequest({
                    method: "GET",
                    url: "auth/me/",
                    signal: controller.signal
                });

                if (!controller.signal.aborted) {
                    setProfile(response.data);
                }

            } catch {

                if (!controller.signal.aborted) {
                    setError("Unable to retrieve your profile.");
                }
            }
        }

        fetchProfile();

        return () => controller.abort();

    }, [protectedRequest]);


    if (error) {

        return (
            <p className="p-8 text-red-600">
                {error}
            </p>
        );
    }


    if (!profile) {

        return (
            <p className="p-8">
                Loading profile...
            </p>
        );
    }


    return (

        <div className="max-w-2xl mx-auto p-8">

            <h1 className="text-3xl font-bold mb-8">
                My Profile
            </h1>

            <div className="bg-white p-8 rounded-2xl shadow">

                <div className="w-20 h-20 rounded-full bg-indigo-600 text-white flex items-center justify-center text-3xl font-bold mb-6">

                    {(profile.first_name || profile.email)
                        .charAt(0)
                        .toUpperCase()}

                </div>

                <div className="space-y-5">

                    <div>
                        <p className="text-gray-500">User ID</p>
                        <p>{profile.id}</p>
                    </div>

                    <div>
                        <p className="text-gray-500">First Name</p>
                        <p>{profile.first_name || "Not provided"}</p>
                    </div>

                    <div>
                        <p className="text-gray-500">Last Name</p>
                        <p>{profile.last_name || "Not provided"}</p>
                    </div>

                    <div>
                        <p className="text-gray-500">Email Address</p>
                        <p>{profile.email}</p>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Profile;