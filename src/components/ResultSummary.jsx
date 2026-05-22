import React from 'react';
import { FaChartBar, FaTrophy, FaCheckCircle } from 'react-icons/fa';

const ResultSummary = ({ testResult }) => {
  if (!testResult) return null;

  const { scores, top3Categories, overallPercentage, performanceLevel, answeredQuestions, totalQuestions } = testResult;

  const getScoreColor = (score) => {
    if (score >= 85) return 'success';
    if (score >= 70) return 'primary';
    if (score >= 50) return 'warning';
    return 'danger';
  };

  const getScoreLevel = (score) => {
    if (score >= 85) return 'Excellent';
    if (score >= 70) return 'Good';
    if (score >= 50) return 'Average';
    return 'Needs Improvement';
  };

  return (
    <div className="result-summary">
      <h3 className="mb-4">
        <FaChartBar className="me-2" /> Test Results Summary
      </h3>

      <div className="row g-4 mb-4">
        {/* Overall Score Card */}
        <div className="col-md-4">
          <div className={`card border-0 shadow-sm h-100 bg-gradient`}>
            <div className={`card-body text-center bg-${getScoreColor(overallPercentage)} bg-opacity-10`}>
              <div className="display-4 fw-bold text-primary mb-2">{overallPercentage}%</div>
              <div className="text-muted mb-2">Overall Score</div>
              <span className={`badge bg-${getScoreColor(overallPercentage)} fs-6`}>
                {performanceLevel}
              </span>
            </div>
          </div>
        </div>

        {/* Questions Answered Card */}
        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body text-center">
              <div className="display-4 fw-bold text-success mb-2">
                {answeredQuestions}/{totalQuestions}
              </div>
              <div className="text-muted mb-2">Questions Answered</div>
              <div className="text-muted small">Total questions completed</div>
            </div>
          </div>
        </div>

        {/* Top Category Card */}
        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body text-center">
              <div className="display-4 fw-bold text-info mb-2">
                <FaTrophy />
              </div>
              <div className="text-muted mb-2">Top Category</div>
              <div className="fw-bold text-dark">
                {top3Categories[0]?.category || 'N/A'}
              </div>
              <div className="text-muted small">
                Score: {top3Categories[0]?.score || 0}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category-wise Performance */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white">
          <h5 className="mb-0">Category-wise Performance</h5>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Score</th>
                  <th>Level</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(scores).map(([category, score]) => (
                  <tr key={category}>
                    <td>{category}</td>
                    <td>
                      <strong className={`text-${getScoreColor(score)}`}>{score}</strong>
                    </td>
                    <td>
                      <span className={`badge bg-${getScoreColor(score)}`}>
                        {getScoreLevel(score)}
                      </span>
                    </td>
                    <td>
                      {score >= 3 ? (
                        <span className="text-success">
                          <FaCheckCircle /> Pass
                        </span>
                      ) : (
                        <span className="text-danger">Needs Improvement</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultSummary;
