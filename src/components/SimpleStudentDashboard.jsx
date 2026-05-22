import React, { useState } from 'react';
import TestResults from './TestResults.jsx';
import StudentDetailsCard from './StudentDetailsCard.jsx';
import StudentReport from './StudentReport.jsx';
import ResultSummary from './ResultSummary.jsx';
import {
  FaUser,
  FaGraduationCap,
  FaChartBar,
  FaBrain,
  FaLightbulb,
  FaBriefcase,
  FaDownload,
  FaSearch,
  FaFileAlt,
  FaCertificate,
  FaCheckCircle,
  FaExclamationTriangle,
  FaInfoCircle
} from 'react-icons/fa';
import { getStudentByCouponCode } from '../utils/studentManagement.js';

const SimpleStudentDashboard = () => {
  const [couponCode, setCouponCode] = useState('');
  const [studentData, setStudentData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [previousCode, setPreviousCode] = useState(() => {
    return localStorage.getItem('lastCouponCode') || '';
  });

  const handleUsePreviousCode = () => {
    setCouponCode(previousCode);
    setError('');
  };

  const handleCouponSubmit = async (e) => {
    e.preventDefault();
    if (!couponCode.trim()) {
      setError('Please enter a valid coupon code');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Look up student by coupon code using the utility function
      const student = getStudentByCouponCode(couponCode.toUpperCase());
      
      if (student) {
        // Save the coupon code to localStorage for future use
        localStorage.setItem('lastCouponCode', couponCode.toUpperCase());
        setPreviousCode(couponCode.toUpperCase());
        
        // Create student data object with ALL available information
        const studentData = {
          studentInfo: {
            name: student.fullName || student.name,
            class: 'Student',
            testId: 'SOTDA' + student.id,
            couponCode: student.couponCode,
            testDate: student.createdAt ? new Date(student.createdAt).toLocaleDateString() : new Date().toLocaleDateString(),
            school: student.institute || 'Not specified',
            email: student.email,
            phone: student.phone,
            grade: student.grade || 'Not specified',
            testStatus: student.testStatus || 'Not Attempted'
          },
          registrationInfo: {
            registeredAt: student.createdAt,
            hasTestResults: student.testResult ? true : false,
            lastUpdated: student.updatedAt ? new Date(student.updatedAt).toLocaleDateString() : 'N/A'
          }
        };
        
        // If student has test results, add them to the data
        if (student.testResult) {
          studentData.testResult = student.testResult;
        }
        
        setStudentData(studentData);
        setActiveTab('overview');
      } else {
        setError('Invalid coupon code. Please check and try again.');
      }
    } catch (error) {
      console.error('Error fetching student data:', error);
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 85) return '#10b981';
    if (score >= 70) return '#3b82f6';
    if (score >= 50) return '#f59e0b';
    return '#ef4444';
  };

  const getScoreLevel = (score) => {
    if (score >= 85) return 'Excellent';
    if (score >= 70) return 'Good';
    if (score >= 50) return 'Average';
    return 'Needs Improvement';
  };

  const HeaderSection = () => (
    <div style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '2rem',
      borderRadius: '16px',
      marginBottom: '2rem',
      boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 'bold', margin: '0 0 0.5rem 0' }}>
            {studentData.studentInfo.name}
          </h1>
          <div style={{ display: 'flex', gap: '2rem', fontSize: '1.1rem', flexWrap: 'wrap' }}>
            <span><FaGraduationCap /> {studentData.studentInfo.class}</span>
            <span><FaFileAlt /> Test ID: {studentData.studentInfo.testId}</span>
            <span>📅 {studentData.studentInfo.testDate}</span>
            <span>📱 {studentData.studentInfo.phone}</span>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>Coupon Code</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{studentData.studentInfo.couponCode}</div>
          <div style={{ 
            marginTop: '0.5rem',
            background: studentData.registrationInfo?.hasTestResults ? '#10b981' : '#f59e0b', 
            color: 'white', 
            padding: '0.25rem 0.75rem', 
            borderRadius: '20px',
            fontSize: '0.8rem',
            display: 'inline-block'
          }}>
            {studentData.registrationInfo?.hasTestResults ? '✓ Test Completed' : '⏳ Registration Only'}
          </div>
        </div>
      </div>
    </div>
  );

  // Summary Section
  const SummarySection = () => (
    <div style={{ marginBottom: '2rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '0 0 1.5rem 0', color: '#1f2937' }}>
        <FaChartBar /> Summary of Results
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
        <div style={{ 
          background: 'linear-gradient(135deg, #667eea, #764ba2)', 
          color: 'white', 
          padding: '1.5rem', 
          borderRadius: '12px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.1rem' }}>Top Career Clusters</h3>
          {studentData.summary.topCareerClusters.map((cluster, index) => (
            <div key={index} style={{ 
              background: 'rgba(255,255,255,0.2)', 
              padding: '0.5rem 1rem', 
              borderRadius: '20px', 
              margin: '0.25rem 0',
              display: 'inline-block'
            }}>
              {cluster}
            </div>
          ))}
        </div>
        
        <div style={{ 
          background: 'linear-gradient(135deg, #f093fb, #f5576c)', 
          color: 'white', 
          padding: '1.5rem', 
          borderRadius: '12px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.1rem' }}>Recommended Streams</h3>
          {studentData.summary.recommendedStreams.map((stream, index) => (
            <div key={index} style={{ 
              background: 'rgba(255,255,255,0.2)', 
              padding: '0.5rem 1rem', 
              borderRadius: '20px', 
              margin: '0.25rem 0',
              display: 'inline-block'
            }}>
              {stream}
            </div>
          ))}
        </div>
        
        <div style={{ 
          background: 'linear-gradient(135deg, #4facfe, #00f2fe)', 
          color: 'white', 
          padding: '1.5rem', 
          borderRadius: '12px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.1rem' }}>Top Interests (RIASEC)</h3>
          {studentData.summary.topInterests.map((interest, index) => (
            <div key={index} style={{ 
              background: 'rgba(255,255,255,0.2)', 
              padding: '0.5rem 1rem', 
              borderRadius: '20px', 
              margin: '0.25rem 0',
              display: 'inline-block'
            }}>
              {interest}
            </div>
          ))}
        </div>
        
        <div style={{ 
          background: 'linear-gradient(135deg, #fa709a, #fee140)', 
          color: 'white', 
          padding: '1.5rem', 
          borderRadius: '12px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.1rem' }}>Top Abilities</h3>
          {studentData.summary.topAbilities.map((ability, index) => (
            <div key={index} style={{ 
              background: 'rgba(255,255,255,0.2)', 
              padding: '0.5rem 1rem', 
              borderRadius: '20px', 
              margin: '0.25rem 0',
              display: 'inline-block'
            }}>
              {ability}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Interest Assessment Section
  const InterestSection = () => (
    <div style={{ marginBottom: '2rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '0 0 1.5rem 0', color: '#1f2937' }}>
        <FaBrain /> Interest Assessment (RIASEC Model)
      </h2>
      <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          {Object.entries(studentData.interestAssessment).map(([key, value]) => (
            <div key={key} style={{ textAlign: 'center' }}>
              <div style={{ 
                height: '120px', 
                display: 'flex', 
                alignItems: 'flex-end', 
                justifyContent: 'center',
                marginBottom: '0.5rem'
              }}>
                <div style={{ 
                  width: '60px', 
                  height: `${value * 1.2}px`, 
                  background: getScoreColor(value),
                  borderRadius: '8px 8px 0 0',
                  transition: 'all 0.3s ease'
                }}></div>
              </div>
              <div style={{ fontWeight: 'bold', textTransform: 'capitalize' }}>{key}</div>
              <div style={{ color: getScoreColor(value), fontWeight: 'bold' }}>{value}%</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Abilities Section
  const AbilitiesSection = () => (
    <div style={{ marginBottom: '2rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '0 0 1.5rem 0', color: '#1f2937' }}>
        <FaChartBar /> Abilities Assessment
      </h2>
      <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
        {Object.entries(studentData.abilities).map(([key, value]) => (
          <div key={key} style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ fontWeight: 'bold', textTransform: 'capitalize' }}>{key}</span>
              <span style={{ color: getScoreColor(value), fontWeight: 'bold' }}>
                {value}% - {getScoreLevel(value)}
              </span>
            </div>
            <div style={{ 
              width: '100%', 
              height: '20px', 
              backgroundColor: '#e5e7eb', 
              borderRadius: '10px',
              overflow: 'hidden'
            }}>
              <div style={{ 
                width: `${value}%`, 
                height: '100%', 
                background: getScoreColor(value),
                borderRadius: '10px',
                transition: 'width 0.5s ease'
              }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Career Clusters Section
  const CareerClustersSection = () => (
    <div style={{ marginBottom: '2rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '0 0 1.5rem 0', color: '#1f2937' }}>
        <FaBriefcase /> Recommended Career Clusters
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
        {studentData.careerClusters.map((cluster, index) => (
          <div key={index} style={{ 
            background: 'white', 
            padding: '2rem', 
            borderRadius: '12px', 
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            border: `3px solid ${getScoreColor(cluster.matchPercentage)}`
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ margin: 0, fontSize: '1.2rem', color: '#1f2937' }}>{cluster.name}</h3>
              <span style={{ 
                background: getScoreColor(cluster.matchPercentage), 
                color: 'white', 
                padding: '0.25rem 0.75rem', 
                borderRadius: '20px',
                fontWeight: 'bold'
              }}>
                {cluster.matchPercentage}% Match
              </span>
            </div>
            
            <p style={{ color: '#6b7280', marginBottom: '1.5rem', lineHeight: '1.5' }}>
              {cluster.description}
            </p>
            
            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ margin: '0 0 0.75rem 0', color: '#374151' }}>Top Pathways</h4>
              {cluster.pathways.map((pathway, pIndex) => (
                <div key={pIndex} style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  padding: '0.5rem',
                  background: '#f8fafc',
                  borderRadius: '6px',
                  marginBottom: '0.5rem'
                }}>
                  <span>{pathway.name}</span>
                  <span style={{ color: getScoreColor(pathway.percentage), fontWeight: 'bold' }}>
                    {pathway.percentage}%
                  </span>
                </div>
              ))}
            </div>
            
            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ margin: '0 0 0.75rem 0', color: '#374151' }}>Recommended Streams</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {cluster.recommendedStreams.map((stream, sIndex) => (
                  <span key={sIndex} style={{ 
                    background: '#e0e7ff', 
                    color: '#3730a3', 
                    padding: '0.25rem 0.75rem', 
                    borderRadius: '12px',
                    fontSize: '0.9rem'
                  }}>
                    {stream}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h4 style={{ margin: '0 0 0.75rem 0', color: '#374151' }}>Education Options</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {cluster.education.map((edu, eIndex) => (
                  <span key={eIndex} style={{ 
                    background: '#fef3c7', 
                    color: '#92400e', 
                    padding: '0.25rem 0.75rem', 
                    borderRadius: '12px',
                    fontSize: '0.9rem'
                  }}>
                    {edu}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Final Report Section
  const FinalReportSection = () => (
    <div style={{ marginBottom: '2rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '0 0 1.5rem 0', color: '#1f2937' }}>
        <FaCheckCircle /> Final Smart Report
      </h2>
      <div style={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
        color: 'white', 
        padding: '2rem', 
        borderRadius: '16px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          <div>
            <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.2rem' }}>Best Career Options</h3>
            {studentData.finalReport.bestCareers.map((career, index) => (
              <div key={index} style={{ 
                background: 'rgba(255,255,255,0.2)', 
                padding: '0.75rem', 
                borderRadius: '8px', 
                marginBottom: '0.5rem',
                backdropFilter: 'blur(10px)'
              }}>
                {index + 1}. {career}
              </div>
            ))}
          </div>
          
          <div>
            <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.2rem' }}>Suggested Courses</h3>
            {studentData.finalReport.suggestedCourses.map((course, index) => (
              <div key={index} style={{ 
                background: 'rgba(255,255,255,0.2)', 
                padding: '0.75rem', 
                borderRadius: '8px', 
                marginBottom: '0.5rem',
                backdropFilter: 'blur(10px)'
              }}>
                {course}
              </div>
            ))}
          </div>
          
          <div>
            <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.2rem' }}>Recommended Colleges</h3>
            {studentData.finalReport.colleges.map((college, index) => (
              <div key={index} style={{ 
                background: 'rgba(255,255,255,0.2)', 
                padding: '0.75rem', 
                borderRadius: '8px', 
                marginBottom: '0.5rem',
                backdropFilter: 'blur(10px)'
              }}>
                {college}
              </div>
            ))}
          </div>
        </div>
        
        <div style={{ marginTop: '2rem' }}>
          <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.2rem' }}>Skill Improvement Tips</h3>
          {studentData.finalReport.skillTips.map((tip, index) => (
            <div key={index} style={{ 
              background: 'rgba(255,255,255,0.2)', 
              padding: '0.75rem', 
              borderRadius: '8px', 
              marginBottom: '0.5rem',
              backdropFilter: 'blur(10px)'
            }}>
              <FaCheckCircle style={{ marginRight: '0.5rem' }} />
              {tip}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Tab navigation - Shows all available data sections
  const tabs = [
    { id: 'overview', label: 'Overview', icon: FaChartBar },
    { id: 'details', label: 'All Details', icon: FaUser },
    { id: 'test', label: 'Test Results', icon: FaBrain },
    { id: 'report', label: 'Student Report', icon: FaFileAlt }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div>
            <HeaderSection />
            <StudentDetailsCard studentData={studentData} />
          </div>
        );
      case 'details':
        return (
          <div className="alert alert-info" role="alert">
            <FaInfoCircle className="me-2" />
            Student details are available in the Overview tab.
          </div>
        );
      case 'test':
        return studentData.registrationInfo?.hasTestResults ? (
          <div>
            <HeaderSection />
            <ResultSummary testResult={studentData.testResult} />
          </div>
        ) : (
          <TestResults />
        );
      case 'report':
        return studentData.registrationInfo?.hasTestResults ? (
          <StudentReport studentData={studentData} />
        ) : (
          <div className="card border-0 shadow-sm text-center py-5">
            <div className="card-body">
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📋</div>
              <h3 className="mb-2">Student Report Not Available</h3>
              <p className="text-muted">
                Complete your career assessment test to generate your full psychometric report.
              </p>
            </div>
          </div>
        );
      default:
        return (
          <div>
            <HeaderSection />
            <StudentDetailsCard studentData={studentData} />
          </div>
        );
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      
      {/* Main Content */}
      <main style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem', marginTop: '4rem' }}>
        {!studentData ? (
          // Coupon Code Input
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            minHeight: 'calc(100vh - 200px)'
          }}>
            <div style={{ 
              background: 'white', 
              padding: '3rem', 
              borderRadius: '16px', 
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
              textAlign: 'center',
              maxWidth: '500px',
              width: '100%'
            }}>
              <div style={{ 
                width: '80px', 
                height: '80px', 
                borderRadius: '50%', 
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 2rem auto',
                color: 'white',
                fontSize: '2rem'
              }}>
                🎓
              </div>
              
              <h2 style={{ margin: '0 0 1rem 0', color: '#1f2937' }}>
                Enter Your Unique Coupon Code
              </h2>
              <p style={{ margin: '0 0 2rem 0', color: '#6b7280' }}>
                Access your personalized psychometric career report
              </p>
              
              <form onSubmit={handleCouponSubmit}>
                <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
                  <FaSearch style={{ 
                    position: 'absolute', 
                    left: '1rem', 
                    top: '50%', 
                    transform: 'translateY(-50%)',
                    color: '#9ca3af'
                  }} />
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="Enter coupon code (e.g., RAH3210)"
                    style={{
                      width: '100%',
                      padding: '1rem 1rem 1rem 3rem',
                      border: '2px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      outline: 'none',
                      transition: 'border-color 0.3s ease'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#667eea'}
                    onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                  />
                </div>
                
                {error && (
                  <div style={{ 
                    background: '#fef2f2', 
                    color: '#dc2626', 
                    padding: '0.75rem', 
                    borderRadius: '8px', 
                    marginBottom: '1rem',
                    fontSize: '0.9rem'
                  }}>
                    {error}
                  </div>
                )}
                
                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    width: '100%',
                    background: loading ? '#9ca3af' : 'linear-gradient(135deg, #667eea, #764ba2)',
                    color: 'white',
                    border: 'none',
                    padding: '1rem',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {loading ? (
                    <span>Loading...</span>
                  ) : (
                    <span>Generate Report</span>
                  )}
                </button>
              </form>
              
              {previousCode && !studentData && (
                <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                  <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', color: '#6b7280' }}>
                    Previously used code:
                  </p>
                  <button
                    onClick={handleUsePreviousCode}
                    style={{
                      background: '#e0e7ff',
                      color: '#3730a3',
                      border: '2px solid #667eea',
                      padding: '0.5rem 1rem',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => {
                      e.target.style.background = '#667eea';
                      e.target.style.color = 'white';
                    }}
                    onMouseOut={(e) => {
                      e.target.style.background = '#e0e7ff';
                      e.target.style.color = '#3730a3';
                    }}
                  >
                    {previousCode}
                  </button>
                </div>
              )}
              
            </div>
          </div>
        ) : (
          // Dashboard Content
          <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '2rem' }}>
            {/* Sidebar */}
            <aside style={{ 
              background: 'white', 
              padding: '1.5rem', 
              borderRadius: '12px', 
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
              height: 'fit-content',
              position: 'sticky',
              top: '100px'
            }}>
              {/* Profile Card */}
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <div style={{ 
                  width: '80px', 
                  height: '80px', 
                  borderRadius: '50%', 
                  background: 'linear-gradient(135deg, #667eea, #764ba2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1rem auto',
                  color: 'white',
                  fontSize: '2rem',
                  fontWeight: 'bold'
                }}>
                  {studentData.studentInfo.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 style={{ margin: '0 0 0.5rem 0', color: '#1f2937', fontSize: '1.1rem' }}>
                  {studentData.studentInfo.name}
                </h3>
                <p style={{ margin: '0 0 0.25rem 0', color: '#6b7280', fontSize: '0.9rem' }}>
                  {studentData.studentInfo.class}
                </p>
                <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.8rem', color: '#6b7280' }}>
                  {studentData.studentInfo.school}
                </p>
                <div style={{ 
                  background: studentData.registrationInfo?.hasTestResults ? '#10b981' : '#f59e0b', 
                  color: 'white', 
                  padding: '0.25rem 0.75rem', 
                  borderRadius: '20px',
                  fontSize: '0.75rem',
                  display: 'inline-block'
                }}>
                  {studentData.registrationInfo?.hasTestResults ? '✓ Completed' : '⏳ Pending'}
                </div>
              </div>
              
              {/* Quick Info */}
              <div style={{ marginBottom: '1.5rem', padding: '1rem', background: '#f8fafc', borderRadius: '8px' }}>
                <h4 style={{ margin: '0 0 0.75rem 0', color: '#374151', fontSize: '0.9rem' }}>🎫 Quick Info</h4>
                <p style={{ margin: '0.25rem 0', fontSize: '0.85rem', color: '#6b7280' }}>
                  <strong>Coupon:</strong> {studentData.studentInfo.couponCode}
                </p>
                <p style={{ margin: '0.25rem 0', fontSize: '0.85rem', color: '#6b7280' }}>
                  <strong>Test ID:</strong> {studentData.studentInfo.testId}
                </p>
                <p style={{ margin: '0.25rem 0', fontSize: '0.85rem', color: '#6b7280' }}>
                  <strong>Phone:</strong> {studentData.studentInfo.phone}
                </p>
              </div>
              
              {/* Tab Navigation */}
              <nav>
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      padding: '0.75rem',
                      border: 'none',
                      borderRadius: '8px',
                      background: activeTab === tab.id ? '#667eea' : 'transparent',
                      color: activeTab === tab.id ? 'white' : '#6b7280',
                      cursor: 'pointer',
                      marginBottom: '0.5rem',
                      transition: 'all 0.3s ease',
                      fontSize: '0.9rem',
                      fontWeight: activeTab === tab.id ? 'bold' : 'normal'
                    }}
                  >
                    <tab.icon />
                    {tab.label}
                  </button>
                ))}
              </nav>
            </aside>
            
            {/* Main Content Area */}
            <div>
              {renderTabContent()}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default SimpleStudentDashboard;
