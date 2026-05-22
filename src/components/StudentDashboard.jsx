import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const StudentDashboard = () => {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const studentData = location.state?.student;
    if (studentData) {
      setTimeout(() => setStudent(studentData), 0);
    } else {
      // If no student data in state, redirect to coupon code page
      setTimeout(() => navigate('/coupon-code'), 0);
    }
    setTimeout(() => setLoading(false), 0);
  }, [location, navigate]);

  const handleLogout = () => {
    navigate('/coupon-code');
  };

  const handleDownloadReport = () => {
    if (!student) return;
    
    const reportContent = `
STUDENT REPORT
================
Name: ${student.name}
Email: ${student.email}
Phone: ${student.phone}
Institute: ${student.institute || 'Not specified'}
Coupon Code: ${student.couponCode}
Registration Date: ${new Date(student.registrationDate).toLocaleDateString()}

APTITUDE REPORT
---------------
Score: ${student.aptitudeReport?.score || 'Not available'}
Strengths: ${student.aptitudeReport?.strengths?.join(', ') || 'Not available'}
Weaknesses: ${student.aptitudeReport?.weaknesses?.join(', ') || 'Not available'}

PSYCHOMETRIC REPORT
-------------------
Personality Type: ${student.psychometricReport?.personalityType || 'Not available'}
Career Suggestions: ${student.psychometricReport?.careerSuggestions?.join(', ') || 'Not available'}

Generated on: ${new Date().toLocaleString()}
    `;

    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `student-report-${student.couponCode}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePrintReport = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="min-vh-100 bg-light d-flex align-items-center justify-content-center">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading student dashboard...</p>
        </div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="min-vh-100 bg-light d-flex align-items-center justify-content-center">
        <div className="text-center">
          <div className="alert alert-danger">
            Student data not found. Please enter your coupon code again.
          </div>
          <button 
            className="btn btn-primary" 
            onClick={() => navigate('/coupon-code')}
          >
            Enter Coupon Code
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100 bg-light" style={{ paddingTop: '80px' }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10">
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h1 className="display-5 fw-bold text-dark mb-1">Student Dashboard</h1>
                <p className="text-muted mb-0">Welcome, {student.name}</p>
              </div>
              <button 
                className="btn btn-outline-danger"
                onClick={handleLogout}
              >
                <i className="bi bi-box-arrow-right me-2"></i>
                Logout
              </button>
            </div>

            {/* Action Buttons */}
            <div className="d-flex gap-2 mb-4">
              <button 
                className="btn btn-primary"
                onClick={handleDownloadReport}
              >
                <i className="bi bi-download me-2"></i>
                Download Report
              </button>
              <button 
                className="btn btn-secondary"
                onClick={handlePrintReport}
              >
                <i className="bi bi-printer me-2"></i>
                Print Report
              </button>
            </div>

            {/* Basic Details Card */}
            <div className="card mb-4">
              <div className="card-header bg-primary text-white">
                <h5 className="mb-0">
                  <i className="bi bi-person me-2"></i>
                  Basic Details
                </h5>
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <strong>Name:</strong>
                    <p className="mb-0">{student.name}</p>
                  </div>
                  <div className="col-md-6 mb-3">
                    <strong>Email:</strong>
                    <p className="mb-0">{student.email}</p>
                  </div>
                  <div className="col-md-6 mb-3">
                    <strong>Phone:</strong>
                    <p className="mb-0">{student.phone}</p>
                  </div>
                  <div className="col-md-6 mb-3">
                    <strong>Institute:</strong>
                    <p className="mb-0">{student.institute || 'Not specified'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Coupon Info Card */}
            <div className="card mb-4">
              <div className="card-header bg-success text-white">
                <h5 className="mb-0">
                  <i className="bi bi-ticket-perforated me-2"></i>
                  Coupon Information
                </h5>
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <strong>Coupon Code:</strong>
                    <p className="mb-0">
                      <span className="badge bg-primary fs-6">{student.couponCode}</span>
                    </p>
                  </div>
                  <div className="col-md-6 mb-3">
                    <strong>Registration Date:</strong>
                    <p className="mb-0">
                      {new Date(student.registrationDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Aptitude Report Card */}
            <div className="card mb-4">
              <div className="card-header bg-info text-white">
                <h5 className="mb-0">
                  <i className="bi bi-graph-up me-2"></i>
                  Aptitude Report
                </h5>
              </div>
              <div className="card-body">
                {student.aptitudeReport?.score ? (
                  <>
                    <div className="mb-3">
                      <strong>Score:</strong>
                      <div className="progress mt-2">
                        <div 
                          className="progress-bar bg-info" 
                          role="progressbar" 
                          style={{ width: `${student.aptitudeReport.score}%` }}
                        >
                          {student.aptitudeReport.score}%
                        </div>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <strong>Strengths:</strong>
                        <p className="mb-0">
                          {student.aptitudeReport.strengths?.length > 0 
                            ? student.aptitudeReport.strengths.join(', ')
                            : 'Not available'}
                        </p>
                      </div>
                      <div className="col-md-6 mb-3">
                        <strong>Weaknesses:</strong>
                        <p className="mb-0">
                          {student.aptitudeReport.weaknesses?.length > 0 
                            ? student.aptitudeReport.weaknesses.join(', ')
                            : 'Not available'}
                        </p>
                      </div>
                    </div>
                  </>
                ) : (
                  <p className="text-muted mb-0">Aptitude test not yet taken.</p>
                )}
              </div>
            </div>

            {/* Psychometric Report Card */}
            <div className="card mb-4">
              <div className="card-header bg-warning text-dark">
                <h5 className="mb-0">
                  <i className="bi bi-person-badge me-2"></i>
                  Psychometric Report
                </h5>
              </div>
              <div className="card-body">
                {student.psychometricReport?.personalityType ? (
                  <>
                    <div className="mb-3">
                      <strong>Personality Type:</strong>
                      <p className="mb-0 fs-5">{student.psychometricReport.personalityType}</p>
                    </div>
                    <div className="mb-3">
                      <strong>Career Suggestions:</strong>
                      <ul className="mb-0">
                        {student.psychometricReport.careerSuggestions?.length > 0 
                          ? student.psychometricReport.careerSuggestions.map((suggestion, index) => (
                              <li key={index}>{suggestion}</li>
                            ))
                          : <li className="text-muted">Not available</li>
                        }
                      </ul>
                    </div>
                  </>
                ) : (
                  <p className="text-muted mb-0">Psychometric test not yet taken.</p>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
