function JobList({ jobs, onDelete }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6">

      <h2 className="text-2xl font-bold mb-6">
        Job Applications
      </h2>

      <div className="space-y-4">

        {jobs.map((job) => (
          <div
            key={job.id}
            className="
              border
              rounded-xl
              p-4
              hover:bg-gray-50
              transition
            "
          >
<div>
            <h3 className="font-semibold text-lg">
              {job.company}
            </h3>

            <p className="text-gray-500">
              {job.role}
            </p>

            <span className="inline-block mt-2 text-sm bg-gray-100 px-3 py-1 rounded-full">
              {job.status}
            </span>
            </div>
            <button onClick={() => onDelete(job.id)} className='text-red-500
            hover:text-red-700'>
Delete
            </button>
          </div>

        ))}

      </div>

    </div>
  );
}

export default JobList;
