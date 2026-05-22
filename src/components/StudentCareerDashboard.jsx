import React, { useState, useEffect, useCallback } from 'react';
import { generateStudentReport } from '../utils/studentManagement.js';

const StudentCareerDashboard = () => {
  const [couponCode, setCouponCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [studentData, setStudentData] = useState(null);
  const [reportData, setReportData] = useState(null);

  // Regex validation for coupon code format: AAA1111 (3 letters + 4 digits)
  const validateCouponCode = (code) => {
    const regex = /^[A-Za-z]{3}[0-9]{4}$/;
    return regex.test(code);
  };

  const handleCouponSubmit = useCallback(async (code = couponCode) => {
    const trimmedCode = code.trim();
    
    if (!trimmedCode) {
      setError('Please enter a coupon code');
      return;
    }

    // Validate coupon code format
    if (!validateCouponCode(trimmedCode)) {
      setError('Invalid format. Coupon code must be 3 letters followed by 4 digits (e.g., RAH3210)');
      return;
    }

    setLoading(true);
    setError('');

    console.log('=== Coupon Code Search ===');
    console.log('Entered coupon code:', trimmedCode);
    console.log('Entered coupon code (lowercase):', trimmedCode.toLowerCase());

    try {
      // Call API to fetch student data
      const response = await fetch(`/api/student/${trimmedCode}`);
      const data = await response.json();
      
      console.log('API Response:', data);
      
      if (!response.ok) {
        setError('Invalid Coupon Code');
        setLoading(false);
        return;
      }

      console.log('Setting student data...');
      setStudentData(data);
      console.log('Student data set successfully');
      console.log('Student data structure:', Object.keys(data));
      
      // Generate report if test is completed
      if (data.testStatus === 'Completed' && data.testResult) {
        const report = generateStudentReport(data);
        setReportData(report);
      } else {
        setReportData(null);
      }

      // Clear input if it was manual entry
      if (code === couponCode) {
        setCouponCode('');
      }
      
      setLoading(false);
    } catch (err) {
      console.error('Error fetching student data:', err);
      setError('Error fetching student data');
      setLoading(false);
    }
  }, [couponCode]);

  useEffect(() => {
    // Check if there's a logged-in student
    setTimeout(() => {
      const currentUser = localStorage.getItem('currentUser');
      if (currentUser) {
        try {
          const user = JSON.parse(currentUser);
          if (user.couponCode) {
            // Auto-load student data if logged in
            handleCouponSubmit(user.couponCode);
          }
        } catch (err) {
          console.error('Error parsing current user:', err);
        }
      }
    }, 0);
  }, [handleCouponSubmit]);

  const handleCopyCouponCode = () => {
    if (studentData?.couponCode) {
      navigator.clipboard.writeText(studentData.couponCode);
      alert('Coupon Code copied to clipboard!');
    }
  };

  const handleTakeTest = () => {
    if (studentData?.couponCode) {
      window.location.href = '/career-test';
    }
  };

  const handleDownloadReport = () => {
    if (reportData) {
      // Generate PDF content
      const reportContent = generateReportText(reportData);
      const blob = new Blob([reportContent], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Career_Report_${studentData.name.replace(/\s+/g, '_')}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  const generateReportText = (report) => {
    let text = `CAREER ASSESSMENT REPORT\n`;
    text += `========================\n\n`;
    
    text += `STUDENT INFORMATION\n`;
    text += `------------------\n`;
    text += `Name: ${report.studentInfo.name}\n`;
    text += `Email: ${report.studentInfo.email}\n`;
    text += `Phone: ${report.studentInfo.phone}\n`;
    text += `Grade: ${report.studentInfo.grade}\n`;
    text += `Coupon Code: ${report.studentInfo.couponCode}\n`;
    text += `Registration Date: ${new Date(report.studentInfo.registrationDate).toLocaleDateString()}\n`;
    text += `Test Completion Date: ${new Date(report.studentInfo.testCompletionDate).toLocaleDateString()}\n\n`;
    
    text += `CAREER TEST SCORES\n`;
    text += `------------------\n`;
    Object.entries(report.testScores).forEach(([category, score]) => {
      text += `${category}: ${score}/25\n`;
    });
    text += `\n`;
    
    text += `TOP CAREER RECOMMENDATION\n`;
    text += `-------------------------\n`;
    if (report.topCareer) {
      text += `Career: ${report.topCareer.category}\n`;
      text += `Score: ${report.topCareer.score}/25\n`;
      text += `Level: ${getScoreLevel(report.topCareer.score, 25)}\n\n`;
    }
    
    text += `TOP 3 CAREER OPTIONS\n`;
    text += `-------------------\n`;
    report.top3Careers.forEach((career, index) => {
      text += `${index + 1}. ${career.category} - Score: ${career.score}/25\n`;
    });
    
    text += `\nReport Generated: ${new Date(report.generatedAt).toLocaleString()}`;
    
    return text;
  };

  const getScoreLevel = (score, maxScore) => {
    const percentage = (score / maxScore) * 100;
    if (percentage >= 80) return 'Excellent';
    if (percentage >= 60) return 'Good';
    if (percentage >= 40) return 'Moderate';
    return 'Needs Improvement';
  };

  const getScoreColor = (score, maxScore) => {
    const percentage = (score / maxScore) * 100;
    if (percentage >= 80) return '#10b981'; // Green
    if (percentage >= 60) return '#3b82f6'; // Blue
    if (percentage >= 40) return '#f59e0b'; // Yellow
    return '#ef4444'; // Red
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-vh-100 bg-light" style={{ marginTop: '100px', padding: '20px' }}>
      <div className="container-fluid" style={{ maxWidth: '1200px' }}>
        {/* Header */}
        <div className="card shadow mb-4">
          <div className="card-body">
            <div className="d-flex align-items-center mb-4">
              <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '48px', height: '48px' }}>
                <span style={{ fontSize: '24px' }}>🎓</span>
              </div>
              <div>
                <h1 className="display-6 fw-bold text-dark mb-1">Student Career Assessment System</h1>
                <p className="text-muted">Track your career journey with unique coupon code</p>
              </div>
            </div>

            {/* Coupon Code Input */}
            <div className="row">
              <div className="col-md-6">
                <div className="card border-primary">
                  <div className="card-body">
                    <h5 className="card-title text-primary mb-3">
                      <span className="me-2">🔍</span>
                      Enter Unique Coupon Code
                    </h5>
                    <div className="input-group">
                      <input
                        type="text"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                        placeholder="SOTDA-XXXXXX"
                        className="form-control"
                        disabled={loading}
                      />
                      <button
                        className="btn btn-primary"
                        onClick={() => handleCouponSubmit()}
                        disabled={loading}
                      >
                        {loading ? (
                          <div className="spinner-border spinner-border-sm me-2" role="status">
                            <span className="visually-hidden">Loading...</span>
                          </div>
                        ) : (
                          <span>🔍</span>
                        )}
                        Load
                      </button>
                    </div>
                    {error && (
                      <div className="alert alert-danger mt-3" role="alert">
                        {error}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {studentData && (
          <>
            {/* Student Information */}
            <div className="card shadow mb-4">
              <div className="card-body">
                <h5 className="card-title mb-4">
                  <span className="me-2 text-primary">👤</span>
                  Student Information
                </h5>
                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <strong>Name:</strong> {studentData.name || 'N/A'}
                    </div>
                    <div className="mb-3">
                      <strong>Email:</strong> {studentData.email || 'N/A'}
                    </div>
                    <div className="mb-3">
                      <strong>Phone:</strong> {studentData.phone || 'N/A'}
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <strong>Institute:</strong> {studentData.institute || 'N/A'}
                    </div>
                    <div className="mb-3">
                      <strong>Coupon Code:</strong> 
                      <span className="badge bg-success ms-2">{studentData.couponCode || 'N/A'}</span>
                      <button
                        className="btn btn-sm btn-outline-secondary ms-2"
                        onClick={handleCopyCouponCode}
                        title="Copy Coupon Code"
                      >
                        <span>📋</span>
                      </button>
                    </div>
                    <div className="mb-3">
                      <strong>Registration Date:</strong> {studentData.registrationDate ? formatDate(studentData.registrationDate) : 'N/A'}
                    </div>
                    {studentData.psychometricReport && (
                      <div className="mb-3">
                        <strong>Psychometric Report:</strong>
                        <a href={`/reports/${studentData.couponCode}.pdf`} className="btn btn-sm btn-primary ms-2" target="_blank" rel="noopener noreferrer">
                          📄 Download PDF
                        </a>
                      </div>
                    )}
                  </div>
                </div>
                <div className="mb-3">
                  <strong>Test Status:</strong> 
                  <span className={`badge ms-2 ${studentData.testStatus === 'Completed' ? 'bg-success' : 'bg-warning'}`}>
                    {studentData.testStatus || 'Not Attempted'}
                  </span>
                </div>
                {(!studentData.testStatus || studentData.testStatus === 'Not Attempted') && (
                  <button
                    className="btn btn-primary"
                    onClick={handleTakeTest}
                  >
                    <span className="me-2">📋</span>
                    Take Career Test
                  </button>
                )}
              </div>
            </div>

            {/* Career Results - Only show if test is completed */}
            {studentData.testStatus === 'Completed' && reportData && (
              <>
                {/* Test Results Summary */}
                <div className="card shadow mb-4">
                  <div className="card-body">
                    <h5 className="card-title mb-4">
                      <span className="me-2 text-warning">🏆</span>
                      Career Test Results
                    </h5>
                    <div className="row">
                      <div className="col-md-4">
                        <div className="text-center">
                          <div className="fs-3 fw-bold text-primary">
                            {reportData.topCareer?.category || 'N/A'}
                          </div>
                          <div className="text-muted">Top Career Match</div>
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="text-center">
                          <div className="fs-3 fw-bold text-success">
                            {reportData.topCareer?.score || 0}/25
                          </div>
                          <div className="text-muted">Top Score</div>
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="text-center">
                          <div className="fs-3 fw-bold text-info">
                            {reportData.completionPercentage}%
                          </div>
                          <div className="text-muted">Test Completion</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Charts Section */}
                <div className="row mb-4">
                  <div className="col-md-6">
                    <div className="card shadow">
                      <div className="card-body">
                        <h6 className="card-title">
                          <span className="me-2">📊</span>
                          Career Scores
                        </h6>
                        {Object.keys(reportData.testScores).length > 0 ? (
                          <div className="alert alert-info">
                            Charts temporarily disabled due to SVG rendering issues
                          </div>
                        ) : (
                          <p className="text-muted">No test scores available</p>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="card shadow">
                      <div className="card-body">
                        <h6 className="card-title">
                          <span className="me-2">📊</span>
                          Score Distribution
                        </h6>
                        {Object.keys(reportData.testScores).length > 0 ? (
                          <div className="alert alert-info">
                            Charts temporarily disabled due to SVG rendering issues
                          </div>
                        ) : (
                          <p className="text-muted">No test scores available</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Top 3 Career Recommendations */}
                <div className="card shadow mb-4">
                  <div className="card-body">
                    <h5 className="card-title mb-4">
                      <span className="me-2 text-warning">🏆</span>
                      Top 3 Career Recommendations
                    </h5>
                    <div className="row">
                      {reportData.top3Careers.map((career, index) => (
                        <div className="col-md-4 mb-3" key={index}>
                          <div className="card border-primary h-100">
                            <div className="card-body">
                              <div className="d-flex align-items-center mb-2">
                                <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-center me-2" style={{ width: '32px', height: '32px' }}>
                                  {index + 1}
                                </div>
                                <h6 className="card-title mb-0">{career.category}</h6>
                              </div>
                              <div className="progress mb-2" style={{ height: '8px' }}>
                                <div
                                  className="progress-bar bg-primary"
                                  style={{ 
                                    width: `${(career.score / 25) * 100}%`,
                                    backgroundColor: getScoreColor(career.score, 25)
                                  }}
                                ></div>
                              </div>
                              <div className="text-muted small">
                                Score: {career.score}/25 ({getScoreLevel(career.score, 25)})
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Download Report */}
                <div className="card shadow">
                  <div className="card-body">
                    <h5 className="card-title mb-4">
                      <span className="me-2 text-primary">📄</span>
                      Career Report
                    </h5>
                    <p className="text-muted mb-4">
                      Download your complete career assessment report with detailed analysis and recommendations.
                    </p>
                    <button
                      className="btn btn-success"
                      onClick={handleDownloadReport}
                    >
                      <span className="me-2">⬇️</span>
                      Download Report
                    </button>
                  </div>
                </div>
              </>
            )}
          </>
        )}

        {/* No Data State */}
        {!studentData && !loading && !error && (
          <div className="card shadow">
            <div className="card-body text-center py-5">
              <span className="fs-1 text-muted mb-3">🎓</span>
              <h5 className="text-muted">Enter your unique coupon code to view your career assessment dashboard</h5>
              <p className="text-muted">Your coupon code was provided during registration</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentCareerDashboard;
