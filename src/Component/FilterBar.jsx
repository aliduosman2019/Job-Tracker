function FilterBar({
  search,
  setSearch,
  filter,
  setFilter,
}) {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search company or role..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="
          w-full
          p-3
          border
          rounded-xl
          outline-none
          focus:ring-2
          focus:ring-blue-400
        "
      />

      {/* Status Filter */}
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="
          w-full
          md:w-52
          p-3
          border
          rounded-xl
          outline-none
          focus:ring-2
          focus:ring-blue-400
        "
      >
        <option value="All">All</option>
        <option value="Applied">Applied</option>
        <option value="Interview">Interview</option>
        <option value="Offer">Offer</option>
        <option value="Rejected">Rejected</option>
      </select>

    </div>
  );
}

export default FilterBar;
