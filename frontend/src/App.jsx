import { Routes, Route } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import Success from './components/Success'
import Cancel from './components/Cancel'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/success" element={<Success />} />
        <Route path="/cancel" element={<Cancel />} />
      </Routes>
    </div>
  )
}

export default App
