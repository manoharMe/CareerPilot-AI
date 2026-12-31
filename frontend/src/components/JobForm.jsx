function JobForm({
    form,
    statuses,
    editing,
    busy,
    onChange,
    onSubmit,
    onCancel
}) {

    const inputClass =
        "w-full border border-gray-300 rounded-lg p-3 focus:outline-indigo-500";

    return (

        <form
            onSubmit={onSubmit}
            className="bg-white rounded-xl shadow p-6"
        >

            <h2 className="text-xl font-bold mb-6">
                {editing ? "Edit Application" : "Add Job Application"}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <div>
                    <label className="block mb-2">Company Name</label>

                    <input
                        name="company_name"
                        value={form.company_name}
                        onChange={onChange}
                        placeholder="Enter company name"
                        maxLength={150}
                        required
                        className={inputClass}
                    />
                </div>

                <div>
                    <label className="block mb-2">Job Title</label>

                    <input
                        name="job_title"
                        value={form.job_title}
                        onChange={onChange}
                        placeholder="Enter job title"
                        maxLength={150}
                        required
                        className={inputClass}
                    />
                </div>

                <div>
                    <label className="block mb-2">Location</label>

                    <input
                        name="location"
                        value={form.location}
                        onChange={onChange}
                        placeholder="Enter location"
                        maxLength={150}
                        className={inputClass}
                    />
                </div>

                <div>
                    <label className="block mb-2">Application URL</label>

                    <input
                        type="url"
                        name="application_url"
                        value={form.application_url}
                        onChange={onChange}
                        placeholder="https://..."
                        maxLength={500}
                        className={inputClass}
                    />
                </div>

                <div>
                    <label className="block mb-2">Status</label>

                    <select
                        name="status"
                        value={form.status}
                        onChange={onChange}
                        className={inputClass}
                    >

                        {statuses.map(([value, label]) => (

                            <option key={value} value={value}>
                                {label}
                            </option>

                        ))}

                    </select>
                </div>

                <div>
                    <label className="block mb-2">Applied Date</label>

                    <input
                        type="date"
                        name="applied_date"
                        value={form.applied_date}
                        onChange={onChange}
                        className={inputClass}
                    />
                </div>

            </div>

            <div className="mt-4">

                <label className="block mb-2">Notes</label>

                <textarea
                    name="notes"
                    value={form.notes}
                    onChange={onChange}
                    rows={3}
                    maxLength={3000}
                    placeholder="Interview details, follow-ups, etc."
                    className={inputClass}
                />

            </div>

            <div className="flex gap-3 mt-6">

                <button
                    type="submit"
                    disabled={busy}
                    className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
                >
                    {busy
                        ? "Please wait..."
                        : editing
                            ? "Update Application"
                            : "Add Application"}
                </button>

                {editing && (

                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={busy}
                        className="bg-gray-200 px-6 py-3 rounded-lg"
                    >
                        Cancel
                    </button>

                )}

            </div>

        </form>
    );
}

export default JobForm;