import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Index from './pages/Index/Index'
import About from './pages/About/About'
import Home from './pages/home/Home'
import Owner from './pages/owner/Owner'

import Contact from './pages/contact/Contact'
import VetDashboard from './pages/vet/VetDashboard'
import ShelterDashboard from './pages/shelter/ShelterDashboard'
import Accountowner from './pages/Index/Accountowner'
import Accountshelter from './pages/Index/Accountshelter'
import Accountvet from './pages/Index/Accountvet'

function AppContent() {
  const location = useLocation()

  return (
    <>
    {!["/accountshelter", "/accountowner","/accountvet", "/"].includes(location.pathname) && <Navbar />}
      <main className='mainApp'>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/owner" element={<Owner />} />
          <Route path="/accountowner" element={<Accountowner />} />
          <Route path="/accountshelter" element={<Accountshelter />} />
          <Route path="/accountvet" element={<Accountvet />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/vet" element={<VetDashboard />} />
          <Route path="/shelter" element={<ShelterDashboard />} />
        </Routes>
      </main>

      {location.pathname !== '/' && <Footer />}
    </>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App

