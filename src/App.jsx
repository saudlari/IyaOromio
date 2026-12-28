import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home/Home.jsx'
import AboutPage from './pages/About/AboutPage.jsx'
import TeamPage from './pages/Team/TeamPage.jsx'
import ContactPage from './pages/Contact/ContactPage.jsx'
import Map from './pages/Map.jsx'
import WomanProfilePage from './pages/WomanProfile/WomanProfilePage.jsx'
import InterviewPage from './pages/InterviewPage/InterviewPage.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/team" element={<TeamPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/map" element={<Map />} />
      <Route path="/women/:id" element={<WomanProfilePage />} />
      <Route path="/women/:id/interview" element={<InterviewPage />} />
    </Routes>
  )
}

export default App