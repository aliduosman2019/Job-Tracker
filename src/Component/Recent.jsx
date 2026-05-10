function RecentApplications() {
  const jobs = [
    {
      id: 1,
      company: "Google",
      role: "Frontend Developer",
      status: "Applied",
    },

    {
      id: 2,
      company: "Meta",
      role: "UI Engineer",
      status: "Interview",
    },

    {
      id: 3,
      company: "Netflix",
      role: "React Developer",
      status: "Offer",
    },
  ];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md mt-6">

      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold">
          Recent Applications
        </h2>

        <p className="text-gray-500 mt-1">
          Your latest job activity
        </p>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>
            <tr className="text-left border-b">

              <th className="pb-3">Company</th>

              <th className="pb-3">Role</th>

              <th className="pb-3">Status</th>

            </tr>
          </thead>

          <tbody>

            {jobs.map((job) => (
              <tr
                key={job.id}
                className="border-b hover:bg-gray-50 transition"
              >

                <td className="py-4 font-medium">
                  {job.company}
                </td>

                <td className="py-4">
                  {job.role}
                </td>

                <td className="py-4">
                  {job.status}
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default RecentApplications;
