import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import AboutMain from './pages/AboutUs/AboutMain'
import AcademicsMain from './pages/Academics/AcademicsMain'
import AdmissionsMain from './pages/Admissions/AdmissionsMain'
import Contact from './pages/Contact/Contact'
import FacilitiesMain from './pages/Facilities/FacilitiesMain'
import Gallery from './pages/Gallery/Gallery'
import Notices from './pages/Notices/Notices'

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<AboutMain />} />
        <Route path='/academics' element={<AcademicsMain />} />
        <Route path='/admissions' element={<AdmissionsMain />} />
        <Route path='/facilities' element={<FacilitiesMain />} />
        <Route path='/gallery' element={<Gallery />} />
        <Route path='/notices' element={<Notices />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
