import { Routes, Route } from 'react-router-dom'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/Navbar'
import Home from './components/Home'
import GuidanceAfter10th from './components/GuidanceAfter10th'
import GuidanceAfter12th from './components/GuidanceAfter12th'
import GuidanceAfterGraduation from './components/GuidanceAfterGraduation'
import InstituteSearch from './components/InstituteSearch'
import CouponCode from './components/CouponCode'
import StudentReport from './components/StudentReport'

function App() {
  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/guidance/after10" element={<GuidanceAfter10th />} />
        <Route path="/guidance/after12" element={<GuidanceAfter12th />} />
        <Route path="/guidance/graduation" element={<GuidanceAfterGraduation />} />
        <Route path="/institute-search" element={<InstituteSearch />} />
        <Route path="/coupon-code" element={<CouponCode />} />
        <Route path="/student-report" element={<StudentReport />} />
      </Routes>
      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2024 SOTDA - Your Career, Our Guidance. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
