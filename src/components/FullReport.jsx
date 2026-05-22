import React from 'react';
import { FaCertificate, FaAward, FaDownload, FaTrophy, FaCheckCircle } from 'react-icons/fa';
import ReportCharts from './ReportCharts.jsx';
import ResultSummary from './ResultSummary.jsx';
import CareerRecommendations from './CareerRecommendations.jsx';
import SkillAnalysis from './SkillAnalysis.jsx';

const FullReport = ({ studentData }) => {
  if (!studentData || !studentData.testResult) {
    return (
      <div className="alert alert-warning" role="alert">
        No test results available. Please complete the assessment test first.
      </div>
    );
  }

  const { studentInfo, testResult } = studentData;
  const { overallPercentage, performanceLevel, answeredQuestions, totalQuestions, top3Categories } = testResult;

  const handleDownloadCertificate = () => {
    alert('Certificate download functionality would be implemented here');
  };

  return (
    <div className="full-report">
      {/* Report Header */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body bg-gradient text-white text-center py-4">
          <h2 className="mb-2">
            <FaCertificate className="me-2" /> Career Assessment Report
          </h2>
          <p className="mb-0">Generated for {studentInfo.name} on {studentInfo.testDate}</p>
        </div>
      </div>

      {/* Result Summary */}
      <div className="mb-4">
        <ResultSummary testResult={testResult} />
      </div>

      {/* Performance Charts */}
      <div className="mb-4">
        <ReportCharts testResult={testResult} />
      </div>

      {/* Skill Analysis */}
      <div className="mb-4">
        <SkillAnalysis testResult={testResult} />
      </div>

      {/* Career Recommendations */}
      <div className="mb-4">
        <CareerRecommendations testResult={testResult} />
      </div>

      {/* Certificate Section */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-header bg-white">
          <h5 className="mb-0">
            <FaCertificate className="me-2" /> Certificate of Completion
          </h5>
        </div>
        <div className="card-body">
          <div className="row align-items-center">
            <div className="col-md-8">
              <div className="bg-light p-4 rounded text-center" style={{ border: '3px solid #667eea' }}>
                <FaTrophy className="text-warning mb-3" style={{ fontSize: '3rem' }} />
                <h4 className="mb-2">Certificate of Achievement</h4>
                <p className="mb-2">
                  This certifies that <strong>{studentInfo.name}</strong>
                </p>
                <p className="mb-2">
                  has successfully completed the Career Assessment Test
                </p>
                <p className="mb-0">
                  with an overall score of <strong>{overallPercentage}%</strong> ({performanceLevel})
                </p>
                <p className="small text-muted mt-3">
                  Test ID: {studentInfo.testId} | Date: {studentInfo.testDate}
                </p>
              </div>
            </div>
            <div className="col-md-4 text-center">
              <button
                onClick={handleDownloadCertificate}
                className="btn btn-primary btn-lg"
              >
                <FaDownload className="me-2" /> Download Certificate
              </button>
              <p className="small text-muted mt-2">
                Available in PDF format
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Achievements Section */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white">
          <h5 className="mb-0">
            <FaAward className="me-2" /> Achievements & Badges
          </h5>
        </div>
        <div className="card-body">
          <div className="row g-3">
            {overallPercentage >= 85 && (
              <div className="col-md-4">
                <div className="card border-0 bg-success bg-opacity-10 h-100">
                  <div className="card-body text-center">
                    <FaTrophy className="text-warning mb-2" style={{ fontSize: '2rem' }} />
                    <h6 className="mb-1">Top Performer</h6>
                    <p className="small text-muted mb-0">Scored 85% or higher</p>
                  </div>
                </div>
              </div>
            )}
            {overallPercentage >= 70 && (
              <div className="col-md-4">
                <div className="card border-0 bg-primary bg-opacity-10 h-100">
                  <div className="card-body text-center">
                    <FaAward className="text-primary mb-2" style={{ fontSize: '2rem' }} />
                    <h6 className="mb-1">High Achiever</h6>
                    <p className="small text-muted mb-0">Scored 70% or higher</p>
                  </div>
                </div>
              </div>
            )}
            {overallPercentage >= 50 && (
              <div className="col-md-4">
                <div className="card border-0 bg-info bg-opacity-10 h-100">
                  <div className="card-body text-center">
                    <FaCertificate className="text-info mb-2" style={{ fontSize: '2rem' }} />
                    <h6 className="mb-1">Test Completed</h6>
                    <p className="small text-muted mb-0">Successfully finished assessment</p>
                  </div>
                </div>
              </div>
            )}
            {top3Categories.length > 0 && (
              <div className="col-md-4">
                <div className="card border-0 bg-warning bg-opacity-10 h-100">
                  <div className="card-body text-center">
                    <FaTrophy className="text-warning mb-2" style={{ fontSize: '2rem' }} />
                    <h6 className="mb-1">Career Focused</h6>
                    <p className="small text-muted mb-0">
                      Top category: {top3Categories[0]?.category}
                    </p>
                  </div>
                </div>
              </div>
            )}
            {answeredQuestions === totalQuestions && (
              <div className="col-md-4">
                <div className="card border-0 bg-success bg-opacity-10 h-100">
                  <div className="card-body text-center">
                    <FaCheckCircle className="text-success mb-2" style={{ fontSize: '2rem' }} />
                    <h6 className="mb-1">Complete Assessment</h6>
                    <p className="small text-muted mb-0">Answered all questions</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FullReport;
