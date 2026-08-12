import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import CharacterCreator from './pages/CharacterCreator'
import CampaignSettings from './pages/CampaignSettings'
import ChatInterface from './pages/ChatInterface'

function App() {
  const [user, setUser] = useState(null)

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register setUser={setUser} />} />
        <Route 
          path="/dashboard" 
          element={user ? <Dashboard user={user} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/character/create" 
          element={user ? <CharacterCreator user={user} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/campaign/settings" 
          element={user ? <CampaignSettings user={user} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/campaign/:id" 
          element={user ? <ChatInterface user={user} /> : <Navigate to="/login" />} 
        />
        <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} />} />
      </Routes>
    </Router>
  )
}

export default App
