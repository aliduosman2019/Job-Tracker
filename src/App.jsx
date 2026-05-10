
import Navbar from './Component/Navbar'
import './App.css'
import { Routes, Route, } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Jobs from './pages/Jobs'


function App() {
 

  return (
    <>
  
    <Navbar />
    <Routes>
      <Route path='/'element={<Dashboard />} />
      <Route path='jobs' element={<Jobs/>} />
    </Routes>
  
    </>
  )
}

export default App
