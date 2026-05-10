import React from 'react'
import Layout from '../Component/Layout'
import Application from '../Component/Application'
import Recharts from '../Component/Recharts'
import RecentApplications from '../Component/Recent'

function Dashboard() {
  return (
    <div>
      <main className="min-h-screen
      
      px-6 py-10 md:px-12 pt-20">
        <Layout />
      </main>


      
        <Application />
        <Recharts />
        <RecentApplications />
      
    </div>
  )
}

export default Dashboard
