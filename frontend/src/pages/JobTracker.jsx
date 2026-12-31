import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import JobForm from "../components/JobForm";


const initialForm = {
    company_name: "",
    job_title: "",
    location: "",
    application_url: "",
    status: "saved",
    applied_date: "",
    notes: ""
};


const statuses = [
    ["saved", "Saved"],
    ["applied", "Applied"],
    ["interview", "Interview"],
    ["offer", "Offer"],
    ["rejected", "Rejected"],
    ["withdrawn", "Withdrawn"]
];


const statusColors = {
    saved: "bg-gray-100 text-gray-700",
    applied: "bg-blue-100 text-blue-700",
    interview: "bg-yellow-100 text-yellow-700",
    offer: "bg-green-100 text-green-700",
    rejected: "bg-red-100 text-red-700",
    withdrawn: "bg-slate-100 text-slate-700"
};


function getErrorMessage(error) {

    const data = error.response?.data;

    if (typeof data?.detail === "string") {
        return data.detail;
    }

    if (data && typeof data === "object") {

        return Object.entries(data)
            .map(([field, value]) => {

                const message = Array.isArray(value)
                    ? value.join(" ")
                    : String(value);

                return `${field}: ${message}`;

            })
            .join(" | ");
    }

    return "Something went wrong. Please try again.";
}


function JobTracker() {

    const { protectedRequest } = useAuth();

    const [form, setForm] = useState({ ...initialForm });

    const [editingId, setEditingId] = useState(null);

    const [saving, setSaving] = useState(false);

    const [deletingId, setDeletingId] = useState(null);

    const [notice, setNotice] = useState(null);

    const [searchInput, setSearchInput] = useState("");

    const [query, setQuery] = useState({
        page: 1,
        search: "",
        status: ""
    });

    const [result, setResult] = useState(null);


    // Retrieve job applications
    useEffect(() => {

        const controller = new AbortController();

        async function fetchJobs() {

            try {

                const response = await protectedRequest({

                    method: "GET",

                    url: "jobs/",

                    params: {
                        page: query.page,
                        search: query.search,
                        status: query.status
                    },

                    signal: controller.signal

                });

                if (!controller.signal.aborted) {

                    setResult({
                        query,
                        data: response.data,
                        error: ""
                    });

                }

            } catch (error) {

                if (!controller.signal.aborted) {

                    setResult({
                        query,
                        data: null,
                        error: "Unable to retrieve applications."
                    });

                }
            }
        }

        fetchJobs();

        return () => controller.abort();

    }, [protectedRequest, query]);


    const currentResult =
        result?.query === query ? result : null;

    const loading = !currentResult;

    const data = currentResult?.data;

    const jobs = data?.results ?? [];


    // Change search, filter or page
    function updateQuery(changes) {

        setQuery(previous => ({
            ...previous,
            ...changes
        }));
    }


    // Handle form inputs
    function handleChange(event) {

        const { name, value } = event.target;

        setForm(previous => ({
            ...previous,
            [name]: value
        }));
    }


    // Reset form after saving or cancelling
    function resetForm() {

        setForm({ ...initialForm });

        setEditingId(null);
    }


    // Create or update application
    async function handleSubmit(event) {

        event.preventDefault();

        setSaving(true);
        setNotice(null);

        const payload = {
            ...form,
            applied_date: form.applied_date || null
        };

        try {

            await protectedRequest({

                method: editingId ? "PATCH" : "POST",

                url: editingId
                    ? `jobs/${editingId}/`
                    : "jobs/",

                data: payload

            });

            setNotice({
                type: "success",
                message: editingId
                    ? "Application updated successfully."
                    : "Application added successfully."
            });

            resetForm();

            updateQuery({ page: 1 });

        } catch (error) {

            setNotice({
                type: "error",
                message: getErrorMessage(error)
            });

        } finally {

            setSaving(false);

        }
    }


    // Load selected application into form
    function handleEdit(job) {

        setEditingId(job.id);

        setNotice(null);

        setForm({
            company_name: job.company_name,
            job_title: job.job_title,
            location: job.location || "",
            application_url: job.application_url || "",
            status: job.status,
            applied_date: job.applied_date || "",
            notes: job.notes || ""
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }


    // Delete application
    async function handleDelete(id) {

        const confirmed = window.confirm(
            "Are you sure you want to delete this application?"
        );

        if (!confirmed) {
            return;
        }

        setDeletingId(id);
        setNotice(null);

        try {

            await protectedRequest({
                method: "DELETE",
                url: `jobs/${id}/`
            });

            if (editingId === id) {
                resetForm();
            }

            setNotice({
                type: "success",
                message: "Application deleted successfully."
            });

            updateQuery({ page: 1 });

        } catch (error) {

            setNotice({
                type: "error",
                message: getErrorMessage(error)
            });

        } finally {

            setDeletingId(null);

        }
    }


    return (

        <main className="max-w-6xl mx-auto p-4 md:p-8">

            <h1 className="text-3xl font-bold mb-2">
                Job Application Tracker
            </h1>

            <p className="text-gray-500 mb-8">
                Manage your job search and track application progress.
            </p>


            {notice && (

                <div
                    role="status"
                    className={`p-4 rounded-lg mb-6 ${
                        notice.type === "success"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                    }`}
                >
                    {notice.message}
                </div>

            )}


            <JobForm
                form={form}
                statuses={statuses}
                editing={editingId !== null}
                busy={saving || deletingId !== null}
                onChange={handleChange}
                onSubmit={handleSubmit}
                onCancel={resetForm}
            />


            <section className="mt-10">

                <h2 className="text-2xl font-bold mb-4">
                    My Applications
                </h2>


                {/* Search and filter */}

                <div className="flex flex-wrap gap-4 mb-6">

                    <form
                        className="flex flex-1 gap-2"
                        onSubmit={(event) => {

                            event.preventDefault();

                            updateQuery({
                                search: searchInput.trim(),
                                page: 1
                            });
                        }}
                    >

                        <input
                            type="search"
                            aria-label="Search applications"
                            placeholder="Search company, role or location"
                            value={searchInput}
                            onChange={(event) =>
                                setSearchInput(event.target.value)
                            }
                            className="flex-1 border border-gray-300 rounded-lg p-3"
                        />

                        <button
                            type="submit"
                            className="bg-indigo-600 text-white rounded-lg px-4"
                        >
                            Search
                        </button>

                    </form>


                    <select
                        aria-label="Filter by status"
                        value={query.status}
                        onChange={(event) =>
                            updateQuery({
                                status: event.target.value,
                                page: 1
                            })
                        }
                        className="border border-gray-300 rounded-lg p-3"
                    >

                        <option value="">All Statuses</option>

                        {statuses.map(([value, label]) => (

                            <option key={value} value={value}>
                                {label}
                            </option>

                        ))}

                    </select>


                    <button
                        onClick={() => {

                            setSearchInput("");

                            updateQuery({
                                search: "",
                                status: "",
                                page: 1
                            });
                        }}
                        className="bg-gray-200 px-4 rounded-lg"
                    >
                        Clear
                    </button>

                </div>


                {loading && (

                    <p className="text-gray-500">
                        Loading applications...
                    </p>

                )}


                {currentResult?.error && (

                    <div className="bg-red-50 text-red-700 p-4 rounded-lg">

                        <p>{currentResult.error}</p>

                        <button
                            onClick={() => updateQuery({ ...query })}
                            className="underline mt-2"
                        >
                            Try again
                        </button>

                    </div>

                )}


                {data && (

                    <>

                        <p className="text-gray-500 mb-4">
                            {data.count} matching applications
                        </p>


                        {jobs.length === 0 && (

                            <div className="bg-white rounded-xl p-10 text-center text-gray-500">

                                No job applications found.

                            </div>

                        )}


                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            {jobs.map(job => (

                                <article
                                    key={job.id}
                                    className="bg-white rounded-xl shadow p-6"
                                >

                                    <div className="flex justify-between items-start gap-3 mb-4">

                                        <div>

                                            <h3 className="text-xl font-bold">
                                                {job.job_title}
                                            </h3>

                                            <p className="text-indigo-600 font-medium">
                                                {job.company_name}
                                            </p>

                                        </div>

                                        <span className={`px-3 py-1 rounded-full text-sm ${statusColors[job.status]}`}>

                                            {job.status_display}

                                        </span>

                                    </div>


                                    <p className="text-gray-600">
                                        Location: {job.location || "Not specified"}
                                    </p>

                                    <p className="text-gray-600 mt-2">
                                        Applied: {job.applied_date || "Not specified"}
                                    </p>


                                    {job.notes && (

                                        <p className="bg-slate-50 p-3 rounded-lg mt-4 whitespace-pre-wrap break-words">
                                            {job.notes}
                                        </p>

                                    )}


                                    {job.application_url && (

                                        <a
                                            href={job.application_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-block text-indigo-600 underline mt-4"
                                        >
                                            Open Job Posting
                                        </a>

                                    )}


                                    <div className="flex gap-3 mt-6">

                                        <button
                                            onClick={() => handleEdit(job)}
                                            disabled={saving || deletingId !== null}
                                            className="bg-blue-600 text-white px-4 py-2 rounded-lg disabled:opacity-50"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => handleDelete(job.id)}
                                            disabled={saving || deletingId !== null}
                                            className="bg-red-600 text-white px-4 py-2 rounded-lg disabled:opacity-50"
                                        >
                                            {deletingId === job.id
                                                ? "Deleting..."
                                                : "Delete"}
                                        </button>

                                    </div>

                                </article>

                            ))}

                        </div>


                        {/* Pagination */}

                        <div className="flex justify-center items-center gap-4 mt-8">

                            <button
                                disabled={!data.previous}
                                onClick={() =>
                                    updateQuery({
                                        page: query.page - 1
                                    })
                                }
                                className="bg-gray-200 px-4 py-2 rounded-lg disabled:opacity-40"
                            >
                                Previous
                            </button>

                            <span>
                                Page {query.page}
                            </span>

                            <button
                                disabled={!data.next}
                                onClick={() =>
                                    updateQuery({
                                        page: query.page + 1
                                    })
                                }
                                className="bg-gray-200 px-4 py-2 rounded-lg disabled:opacity-40"
                            >
                                Next
                            </button>

                        </div>

                    </>

                )}

            </section>

        </main>

    );
}

export default JobTracker;