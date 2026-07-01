import { Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/custom.css';
import Login from './components/login';
import Register from './components/Register';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import GuidanceAfter10th from './components/GuidanceAfter10th';
import GuidanceAfter12th from './components/GuidanceAfter12th';
import GuidanceAfterGraduation from './components/GuidanceAfterGraduation';
import StudentReport from './components/StudentReport';
import ForgotPassword from './components/ForgotPassword';
import StudentDashboard from './components/StudentDashboard';
import Navbar from './components/Navbar';
import { AuthProvider } from './hooks/useAuth.jsx';

function App() {
  return (
    <AuthProvider>
      <div className="app">
        <Routes>
          <Route path="/" element={<><Navbar /><Home /></>} />
          <Route path="/login" element={<><Navbar /><Login /></>} />
          <Route path="/register" element={<><Navbar /><Register /></>} />
          <Route path="/forgot-password" element={<><Navbar /><ForgotPassword /></>} />
          <Route path="/student-dashboard" element={<StudentDashboard />} />
          <Route path="/student" element={<StudentDashboard />} />
          <Route path="/about" element={<><Navbar /><About /></>} />
          <Route path="/contact" element={<><Navbar /><Contact /></>} />
          <Route path="/guidance/10th" element={<><Navbar /><GuidanceAfter10th /></>} />
          <Route path="/guidance/12th" element={<><Navbar /><GuidanceAfter12th /></>} />
          <Route path="/guidance/graduation" element={<><Navbar /><GuidanceAfterGraduation /></>} />
          <Route path="/student-report" element={<><Navbar /><StudentReport /></>} />
        </Routes>
      </div>
    </AuthProvider>
  )
}

export default App
