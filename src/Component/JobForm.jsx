import { useState } from "react";

function JobForm({ onAddJob }) {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!company || !role) return;

    const newJob = {
      id: Date.now(),
      company,
      role,
      status,
    };

    onAddJob(newJob);

    // reset form
    setCompany("");
    setRole("");
    setStatus("Applied");
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">

      <h2 className="text-2xl font-bold mb-6">
        Add New Job
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Company */}
        <input
          type="text"
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="w-full p-3 border rounded-xl"
        />

        {/* Role */}
        <input
          type="text"
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full p-3 border rounded-xl"
        />

        {/* Status */}
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full p-3 border rounded-xl"
        >
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>

        {/* Button */}
        <button
          type="submit"
          className="
            w-full
            bg-blue-500
            text-white
            py-3
            rounded-xl
            font-medium
            hover:bg-blue-600
            transition
          "
        >
          Add Job
        </button>

      </form>

    </div>
  );
}

export default JobForm;
