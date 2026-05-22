import { Routes, Route, useLocation } from 'react-router-dom'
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
import ForgotPassword from './components/ForgotPassword';
import SimpleStudentDashboard from './components/SimpleStudentDashboard.jsx';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import { AuthProvider } from './hooks/useAuth.jsx';
import TestResults from './components/TestResults.jsx';

// New Career Assessment System Components
import CareerTest from './components/CareerTest.jsx';
import ResultPage from './components/ResultPage.jsx';
import Dashboard from './components/Dashboard.jsx';
import LoginNew from './components/login.jsx';
import RegisterNew from './components/Register.jsx';
import AptitudeTest from './components/AptitudeTest.jsx';
import PsychometricTest from './components/PsychometricTestNew.jsx';
import StudentCareerDashboard from './components/StudentCareerDashboard.jsx';
import Settings from './pages/Settings.jsx';
import DeleteAccountTest from './components/DeleteAccountTest.jsx';
import DeleteAccountDebug from './components/DeleteAccountDebug.jsx';
import StudentDashboard from './components/StudentDashboard.jsx';
import CouponCode from './components/CouponCode.jsx';

function App() {
  const location = useLocation();
  const authPages = ['/login', '/register', '/auth/login', '/auth/register', '/forgot-password'];
  const isAuthPage = authPages.includes(location.pathname);

  return (
    <AuthProvider>
      <div className="app">
        {!isAuthPage && <Navbar />}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/student" element={<SimpleStudentDashboard />} />
            <Route path="/student/test-results" element={<TestResults />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/guidance/10th" element={<GuidanceAfter10th />} />
            <Route path="/guidance/12th" element={<GuidanceAfter12th />} />
            <Route path="/guidance/graduation" element={<GuidanceAfterGraduation />} />
            
            {/* New Career Assessment System Routes */}
            <Route path="/career-test" element={<CareerTest />} />
            <Route path="/aptitude-test" element={<AptitudeTest />} />
            <Route path="/psychometric-test" element={<PsychometricTest />} />
            <Route path="/career-results" element={<ResultPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/student-career-dashboard" element={<StudentCareerDashboard />} />
            <Route path="/auth/login" element={<LoginNew />} />
            <Route path="/auth/register" element={<RegisterNew />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/test-delete" element={<DeleteAccountTest />} />
            <Route path="/debug-delete" element={<DeleteAccountDebug />} />
            <Route path="/coupon-code" element={<CouponCode />} />
            <Route path="/student/dashboard" element={<StudentDashboard />} />
          </Routes>
        </main>
        {!isAuthPage && <Footer />}
        {!isAuthPage && <BackToTop />}
      </div>
    </AuthProvider>
  )
}

export default App
