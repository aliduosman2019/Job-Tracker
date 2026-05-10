import React, { useEffect, useState } from 'react'
import JobForm from '../Component/JobForm'
import FilterBar from '../Component/FilterBar'
import JobList from '../Component/JobList'


function Jobs() {
  
  // const [jobs, setJobs] = useState([])
const [search, setSearch] = useState('')
const [filter, setFilter] = useState('All')
const [jobs, setJobs] = useState(() => {
  const savedJobs = localStorage.getItem('jobs')
  return savedJobs ? 
  JSON.parse(savedJobs) : []
})

useEffect(() => {
  localStorage.setItem('jobs', JSON.stringify(jobs))
}, [jobs])

const deleteJob = (id) => {
  const updatedJobs = jobs.filter((job) => job.id !== id);
  setJobs(updatedJobs)
}
   



const filteredJobs = jobs.filter((job) => {
  const matchesSearch =
    job.company
      .toLowerCase()
      .includes(search.toLowerCase()) ||

    job.role
      .toLowerCase()
      .includes(search.toLowerCase());

  const matchesFilter =
    filter === 'All' ||
    job.status === filter;

  return matchesSearch && matchesFilter;
});
  const addJob = (job) => {
    setJobs([job, ...jobs])
  }
  return (
    <div className='space-y-6'>
   
<main className="min-h-screen  px-6 py-10 md:px-12 pt-20">
         <JobForm onAddJob={addJob} />
      </main>
    <FilterBar 
    search={search}
    setSearch={setSearch}
    filter={filter}
    setFilter={setFilter}
    />

    <JobList jobs={filteredJobs}
    onDelete={deleteJob} />
    </div>
  
  )
}

export default Jobs
