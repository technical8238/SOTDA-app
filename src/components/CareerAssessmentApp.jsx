import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/Login.jsx';
import Register from '../pages/Register.jsx';
import Dashboard from './Dashboard.jsx';
import CareerTest from './CareerTest.jsx';
import ResultPage from './ResultPage.jsx';
import { FaGraduationCap, FaSignOutAlt } from 'react-icons/fa';

const CareerAssessmentApp = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [testResults, setTestResults] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing user session using setTimeout to avoid synchronous setState calls
    setTimeout(() => {
      const savedUser = localStorage.getItem('currentUser');
      if (savedUser) {
        try {
          setCurrentUser(JSON.parse(savedUser));
        } catch (error) {
          console.error('Error parsing user data:', error);
          localStorage.removeItem('currentUser');
        }
      }
      setIsLoading(false);
    }, 0);
  }, []);

  const handleLogin = (user) => {
    setCurrentUser(user);
  };

  const handleRegister = (user) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    setTestResults(null);
  };

  const handleTestComplete = (results) => {
    setTestResults(results);
  };

  const handleNavigate = (section) => {
    if (section === 'career-test') {
      window.location.href = '/career-test';
    } else if (section === 'student-report') {
      window.location.href = '/career-results';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <FaGraduationCap className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Loading Career Assessment System...</h2>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <Router>
        <Routes>
          <Route path="/auth/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/auth/register" element={<Register onRegister={handleRegister} />} />
          <Route path="*" element={<Navigate to="/auth/login" replace />} />
        </Routes>
      </Router>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                  <FaGraduationCap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-800">Career Assessment System</h1>
                  <p className="text-sm text-gray-600">Welcome, {currentUser.name}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="text-sm text-gray-600">
                  {currentUser.grade} • {currentUser.email}
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                >
                  <FaSignOutAlt className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main>
          <Routes>
            <Route path="/dashboard" element={<Dashboard studentInfo={currentUser} onNavigate={handleNavigate} />} />
            <Route path="/career-test" element={<CareerTest onComplete={handleTestComplete} studentInfo={currentUser} />} />
            <Route path="/career-results" element={<ResultPage results={testResults} studentInfo={currentUser} />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default CareerAssessmentApp;
