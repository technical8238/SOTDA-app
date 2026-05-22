import React, { useState } from 'react';
import { 
  FaSchool, 
  FaDownload, 
  FaShareAlt, 
  FaPrint, 
  FaUserGraduate,
  FaChartBar,
  FaChartPie,
  FaBrain,
  FaChalkboardTeacher,
  FaBriefcase,
  FaClipboardCheck,
  FaSignature,
  FaLink,
  FaEnvelope,
  FaWhatsapp,
  FaFacebook,
  FaTwitter,
  FaCopy,
  FaTimes
} from 'react-icons/fa';
import './StudentReport.css';

const StudentReport = ({ studentData }) => {
  const [shareSuccess, setShareSuccess] = useState(false);

  if (!studentData || !studentData.testResult) {
    return (
      <div className="alert alert-warning" role="alert">
        No test results available. Please complete the assessment test first.
      </div>
    );
  }

  const { studentInfo, testResult } = studentData;
  const { overallPercentage, answeredQuestions, totalQuestions, top3Categories } = testResult;

  // Mock academic data - In real app, this would come from student records
  const academicData = [
    { subject: 'Mathematics', marks: 85, grade: 'A', percentage: 85 },
    { subject: 'Science', marks: 78, grade: 'B', percentage: 78 },
    { subject: 'English', marks: 92, grade: 'A+', percentage: 92 },
    { subject: 'Social Studies', marks: 75, grade: 'B', percentage: 75 },
    { subject: 'Computer Science', marks: 88, grade: 'A', percentage: 88 }
  ];

  // Skill analysis data from test result
  const skillData = [
    { name: 'Communication Skills', score: 85, rating: 4.5 },
    { name: 'Logical Thinking', score: 78, rating: 4.0 },
    { name: 'Problem Solving', score: 82, rating: 4.2 },
    { name: 'Teamwork', score: 90, rating: 4.8 },
    { name: 'Creativity', score: 75, rating: 3.8 }
  ];

  const handleDownloadPDF = () => {
    window.print();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Student Performance Report',
          text: `Student Performance Report for ${studentInfo.name || 'the student'} - Overall Score: ${overallPercentage}%`,
          url: window.location.href
        });
        setShareSuccess(true);
        setTimeout(() => setShareSuccess(false), 2000);
      } catch (err) {
        console.error('Error sharing:', err);
        // Fallback: copy link to clipboard
        handleCopyLink();
      }
    } else {
      // Fallback for browsers without Web Share API
      handleCopyLink();
    }
  };

  const handleCopyLink = async () => {
    const reportUrl = window.location.href;
    try {
      await navigator.clipboard.writeText(reportUrl);
      alert('Report link copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy link:', err);
      alert('Failed to copy link. Please copy the URL from the browser address bar.');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Calculate grade distribution for pie chart
  const gradeDistribution = {
    'A+': academicData.filter(d => d.grade === 'A+').length,
    'A': academicData.filter(d => d.grade === 'A').length,
    'B': academicData.filter(d => d.grade === 'B').length,
    'C': academicData.filter(d => d.grade === 'C').length
  };

  return (
    <div className="student-report-container">
      {/* Action Buttons - Hidden in Print */}
      <div className="no-print">
        <div className="report-actions d-flex gap-2 mb-4">
          <button className="btn btn-primary" onClick={handleDownloadPDF}>
            <FaDownload className="me-2" /> Download PDF
          </button>
          <button className={`btn btn-secondary ${shareSuccess ? 'btn-success' : ''}`} onClick={handleShare}>
            <FaShareAlt className="me-2" /> {shareSuccess ? 'Shared!' : 'Share Report'}
          </button>
          <button className="btn btn-outline-primary" onClick={handlePrint}>
            <FaPrint className="me-2" /> Print
          </button>
        </div>
      </div>

      {/* A4 Report Container */}
      <div className="report-page">
        {/* Header Section */}
        <div className="report-header">
          <div className="header-content">
            <div className="logo-section">
              <div className="logo-placeholder">
                <FaSchool size={40} />
              </div>
              <div>
                <h3 className="school-name">SOTDA</h3>
                <p className="school-subtitle">Student Online Test & Development Academy</p>
              </div>
            </div>
            <div className="report-title-section">
              <h1 className="report-title">Student Performance Report</h1>
              <p className="report-subtitle">Academic Year 2024-2025</p>
            </div>
            <div className="student-photo-section">
              <div className="student-photo">
                <FaUserGraduate size={50} />
              </div>
            </div>
          </div>
        </div>

        {/* Student Basic Info */}
        <div className="student-info-section">
          <div className="info-grid">
            <div className="info-item">
              <label>Student Name</label>
              <span>{studentInfo.name || 'N/A'}</span>
            </div>
            <div className="info-item">
              <label>Standard</label>
              <span>12th Grade</span>
            </div>
            <div className="info-item">
              <label>Stream</label>
              <span>Science</span>
            </div>
            <div className="info-item">
              <label>Roll Number / ID</label>
              <span>{studentInfo.testId || 'N/A'}</span>
            </div>
            <div className="info-item">
              <label>Date of Report</label>
              <span>{studentInfo.testDate || new Date().toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        {/* Section 1: Academic Overview */}
        <div className="report-section">
          <div className="section-header">
            <FaChartBar className="section-icon" />
            <h2 className="section-title">Academic Overview</h2>
          </div>
          <div className="section-content">
            <table className="academic-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Marks</th>
                  <th>Grade</th>
                  <th>Percentage</th>
                </tr>
              </thead>
              <tbody>
                {academicData.map((data, index) => (
                  <tr key={index}>
                    <td>{data.subject}</td>
                    <td>{data.marks}/100</td>
                    <td className={`grade-${data.grade.toLowerCase().replace('+', '-plus')}`}>{data.grade}</td>
                    <td>
                      <div className="percentage-bar">
                        <div 
                          className="percentage-fill"
                          style={{ width: `${data.percentage}%` }}
                        ></div>
                        <span>{data.percentage}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 2: Performance Analytics */}
        <div className="report-section">
          <div className="section-header">
            <FaChartBar className="section-icon" />
            <h2 className="section-title">Performance Analytics</h2>
          </div>
          <div className="section-content">
            <div className="performance-grid">
              <div className="overall-performance">
                <div className="circular-progress">
                  <svg viewBox="0 0 36 36">
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#e0e0e0"
                      strokeWidth="3"
                    />
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#4CAF50"
                      strokeWidth="3"
                      strokeDasharray={`${overallPercentage}, 100`}
                    />
                  </svg>
                  <div className="progress-text">
                    <span className="percentage">{overallPercentage}%</span>
                    <span className="label">Overall</span>
                  </div>
                </div>
              </div>
              <div className="subject-progress">
                <h4>Subject-wise Progress</h4>
                {academicData.map((data, index) => (
                  <div key={index} className="progress-item">
                    <div className="progress-label">
                      <span>{data.subject}</span>
                      <span>{data.percentage}%</span>
                    </div>
                    <div className="progress-bar">
                      <div 
                        className="progress-fill"
                        style={{ 
                          width: `${data.percentage}%`,
                          backgroundColor: data.percentage >= 85 ? '#4CAF50' : data.percentage >= 70 ? '#2196F3' : data.percentage >= 50 ? '#FF9800' : '#F44336'
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Graph / Visualization */}
        <div className="report-section">
          <div className="section-header">
            <FaChartPie className="section-icon" />
            <h2 className="section-title">Performance Visualization</h2>
          </div>
          <div className="section-content">
            <div className="charts-grid">
              <div className="chart-container">
                <h4>Subject-wise Marks</h4>
                <div className="bar-chart">
                  {academicData.map((data, index) => (
                    <div key={index} className="bar-item">
                      <div className="bar">
                        <div 
                          className="bar-fill"
                          style={{ 
                            height: `${data.percentage}%`,
                            backgroundColor: data.percentage >= 85 ? '#4CAF50' : data.percentage >= 70 ? '#2196F3' : data.percentage >= 50 ? '#FF9800' : '#F44336'
                          }}
                        ></div>
                      </div>
                      <span className="bar-label">{data.subject.substring(0, 3)}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="chart-container">
                <h4>Grade Distribution</h4>
                <div className="pie-chart-legend">
                  {Object.entries(gradeDistribution).map(([grade, count]) => (
                    count > 0 && (
                      <div key={grade} className="legend-item">
                        <div 
                          className="legend-color"
                          style={{ 
                            backgroundColor: grade === 'A+' ? '#4CAF50' : grade === 'A' ? '#2196F3' : grade === 'B' ? '#FF9800' : '#F44336'
                          }}
                        ></div>
                        <span>Grade {grade}: {count}</span>
                      </div>
                    )
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Skill Analysis */}
        <div className="report-section">
          <div className="section-header">
            <FaBrain className="section-icon" />
            <h2 className="section-title">Skill Analysis</h2>
          </div>
          <div className="section-content">
            <div className="skills-grid">
              {skillData.map((skill, index) => (
                <div key={index} className="skill-item">
                  <div className="skill-header">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-score">{skill.score}%</span>
                  </div>
                  <div className="skill-progress">
                    <div 
                      className="skill-progress-fill"
                      style={{ width: `${skill.score}%` }}
                    ></div>
                  </div>
                  <div className="skill-rating">
                    {[...Array(5)].map((_, i) => (
                      <span 
                        key={i} 
                        className={`star ${i < Math.round(skill.rating) ? 'filled' : ''}`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 5: Teacher Remarks */}
        <div className="report-section">
          <div className="section-header">
            <FaChalkboardTeacher className="section-icon" />
            <h2 className="section-title">Teacher Remarks</h2>
          </div>
          <div className="section-content">
            <div className="remarks-content">
              <p>
                <strong>{studentInfo.name || 'The student'}</strong> has demonstrated consistent academic performance throughout the academic year. 
                <strong className="highlight"> Strong analytical skills</strong> are evident in Mathematics and Science subjects.
                The student shows <strong className="highlight">excellent problem-solving abilities</strong> and maintains a positive attitude towards learning.
              </p>
              <p>
                Areas for improvement include <strong className="highlight">time management during examinations</strong> and 
                <strong className="highlight">participation in extracurricular activities</strong>. Regular practice and focused study sessions are recommended.
              </p>
              <p className="closing-remark">
                Overall, <strong>{studentInfo.name || 'the student'}</strong> is on track to achieve excellent results in the upcoming board examinations.
              </p>
            </div>
          </div>
        </div>

        {/* Section 6: Career Suggestions */}
        <div className="report-section">
          <div className="section-header">
            <FaBriefcase className="section-icon" />
            <h2 className="section-title">Career Guidance & Suggestions</h2>
          </div>
          <div className="section-content">
            <div className="career-suggestions">
              {top3Categories && top3Categories.length > 0 ? (
                top3Categories.slice(0, 3).map((category, index) => (
                  <div key={index} className="career-card">
                    <div className="career-rank">{index + 1}</div>
                    <div className="career-content">
                      <h4>{category.category}</h4>
                      <p className="match-percentage">Match: {Math.round(category.score)}%</p>
                      <p className="career-description">
                        Based on your performance and aptitude, this field aligns well with your strengths.
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p>Complete the assessment to receive personalized career recommendations.</p>
              )}
            </div>
          </div>
        </div>

        {/* Section 7: Test Details */}
        <div className="report-section">
          <div className="section-header">
            <FaClipboardCheck className="section-icon" />
            <h2 className="section-title">Test Details</h2>
          </div>
          <div className="section-content">
            <div className="test-details-grid">
              <div className="test-detail-item">
                <label>Test Name</label>
                <span>Career Assessment Test</span>
              </div>
              <div className="test-detail-item">
                <label>Test Date</label>
                <span>{studentInfo.testDate || new Date().toLocaleDateString()}</span>
              </div>
              <div className="test-detail-item">
                <label>Duration</label>
                <span>60 Minutes</span>
              </div>
              <div className="test-detail-item">
                <label>Total Questions</label>
                <span>{totalQuestions}</span>
              </div>
              <div className="test-detail-item">
                <label>Questions Answered</label>
                <span>{answeredQuestions}</span>
              </div>
              <div className="test-detail-item">
                <label>Overall Score</label>
                <span className="score-highlight">{overallPercentage}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="report-footer">
          <div className="footer-content">
            <div className="signature-section">
              <div className="signature-line">
                <FaSignature className="signature-icon" />
                <span className="signature-text">Teacher / Principal Signature</span>
              </div>
            </div>
            <div className="footer-info">
              <p className="generated-by">Generated by SOTDA System</p>
              <p className="page-number">Page 1 of 1</p>
            </div>
          </div>
        </div>

        {/* Watermark */}
        <div className="watermark">
          <span>SOTDA</span>
        </div>
      </div>
    </div>
  );
};

export default StudentReport;
