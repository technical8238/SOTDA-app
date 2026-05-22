import React from 'react';
import { FaChartLine, FaArrowUp, FaArrowDown } from 'react-icons/fa';

const SkillAnalysis = ({ testResult }) => {
  if (!testResult) return null;

  const { skillAnalysis } = testResult;
  const { strengths, weaknesses, average, overallAverage } = skillAnalysis;

  const getSkillLevel = (level) => {
    if (level === 'Excellent' || level === 'Strong') return { color: 'success', icon: FaArrowUp };
    if (level === 'Needs Improvement' || level === 'Developing') return { color: 'warning', icon: FaArrowDown };
    return { color: 'info', icon: FaChartLine };
  };

  return (
    <div className="skill-analysis">
      <h3 className="mb-4">
        <FaChartLine className="me-2" /> Skill Analysis
      </h3>

      {/* Overall Score */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body text-center">
          <div className="display-4 fw-bold text-primary mb-2">{overallAverage}%</div>
          <div className="text-muted mb-0">Overall Skill Average</div>
        </div>
      </div>

      <div className="row g-4 mb-4">
        {/* Strengths */}
        <div className="col-md-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-success text-white">
              <h5 className="mb-0">Strengths</h5>
            </div>
            <div className="card-body">
              {strengths.length > 0 ? (
                strengths.map(({ category, score, level }) => {
                  const skillInfo = getSkillLevel(level);
                  const Icon = skillInfo.icon;

                  return (
                    <div key={category} className="mb-3">
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <span className="fw-bold">{category}</span>
                        <span className="badge bg-success">{Math.round(score * 20)}%</span>
                      </div>
                      <div className="progress" style={{ height: '8px' }}>
                        <div
                          className="progress-bar bg-success"
                          style={{ width: `${score * 20}%` }}
                        ></div>
                      </div>
                      <small className="text-muted">
                        <Icon className="me-1" /> {level}
                      </small>
                    </div>
                  );
                })
              ) : (
                <p className="text-muted mb-0">No strong strengths identified</p>
              )}
            </div>
          </div>
        </div>

        {/* Areas for Improvement */}
        <div className="col-md-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-warning text-dark">
              <h5 className="mb-0">Areas for Improvement</h5>
            </div>
            <div className="card-body">
              {weaknesses.length > 0 ? (
                weaknesses.map(({ category, score, level }) => {
                  const skillInfo = getSkillLevel(level);
                  const Icon = skillInfo.icon;

                  return (
                    <div key={category} className="mb-3">
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <span className="fw-bold">{category}</span>
                        <span className="badge bg-warning text-dark">{Math.round(score * 20)}%</span>
                      </div>
                      <div className="progress" style={{ height: '8px' }}>
                        <div
                          className="progress-bar bg-warning"
                          style={{ width: `${score * 20}%` }}
                        ></div>
                      </div>
                      <small className="text-muted">
                        <Icon className="me-1" /> {level}
                      </small>
                    </div>
                  );
                })
              ) : (
                <p className="text-muted mb-0">All skills are well balanced</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Average Skills */}
      {average.length > 0 && (
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-header bg-info text-white">
            <h5 className="mb-0">Average Skills</h5>
          </div>
          <div className="card-body">
            <div className="row">
              {average.slice(0, 6).map(({ category, score }) => (
                <div key={category} className="col-md-6 mb-3">
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <span className="fw-bold small">{category}</span>
                    <span className="badge bg-info">{Math.round(score * 20)}%</span>
                  </div>
                  <div className="progress" style={{ height: '6px' }}>
                    <div
                      className="progress-bar bg-info"
                      style={{ width: `${score * 20}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SkillAnalysis;
