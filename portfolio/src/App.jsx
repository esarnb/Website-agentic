import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import Projects from './pages/Projects'
import Experience from './pages/Experience'
import StatusAPI from './pages/StatusAPI'
import './App.css'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/status" element={<StatusAPI />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
