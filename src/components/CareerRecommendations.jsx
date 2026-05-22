import React from 'react';
import { FaBriefcase, FaGraduationCap, FaLightbulb, FaStar } from 'react-icons/fa';

const CareerRecommendations = ({ testResult }) => {
  if (!testResult) return null;

  const { careerRecommendations: recommendations } = testResult;

  if (!recommendations || recommendations.length === 0) {
    return (
      <div className="alert alert-warning" role="alert">
        No career recommendations available. Please complete the assessment test.
      </div>
    );
  }

  return (
    <div className="career-recommendations">
      <h3 className="mb-4">
        <FaBriefcase className="me-2" /> Career Recommendations
      </h3>

      <div className="row g-4">
        {recommendations.map((rec, index) => (
          <div key={rec.category} className="col-lg-4 col-md-6">
            <div className={`card border-0 shadow-sm h-100 ${index === 0 ? 'border-primary border-2' : ''}`}>
              <div className={`card-header ${index === 0 ? 'bg-primary text-white' : 'bg-white'}`}>
                <h5 className="mb-0">
                  {index === 0 && <span className="badge bg-warning text-dark me-2">
                    <FaStar className="me-1" /> Top Match
                  </span>}
                  {rec.category}
                </h5>
              </div>
              <div className="card-body">
                {/* Match Percentage */}
                <div className="mb-3">
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <span className="small fw-bold">Match Percentage</span>
                    <span className={`badge ${rec.matchPercentage >= 80 ? 'bg-success' : rec.matchPercentage >= 60 ? 'bg-primary' : 'bg-warning'}`}>
                      {rec.matchPercentage}%
                    </span>
                  </div>
                  <div className="progress" style={{ height: '8px' }}>
                    <div
                      className={`progress-bar ${rec.matchPercentage >= 80 ? 'bg-success' : rec.matchPercentage >= 60 ? 'bg-primary' : 'bg-warning'}`}
                      style={{ width: `${rec.matchPercentage}%` }}
                    ></div>
                  </div>
                  <small className="text-muted">Confidence: {rec.confidence}</small>
                </div>

                {/* Future Goals */}
                <div className="mb-3">
                  <h6 className="text-muted small text-uppercase mb-2">
                    <FaLightbulb className="me-1" /> Future Goals
                  </h6>
                  <p className="mb-0 small">{rec.futureGoals}</p>
                </div>

                {/* Suggested Careers */}
                <div className="mb-3">
                  <h6 className="text-muted small text-uppercase mb-2">
                    <FaBriefcase className="me-1" /> Suggested Careers
                  </h6>
                  <div className="d-flex flex-wrap gap-1">
                    {rec.careers.map((career, idx) => (
                      <span key={idx} className="badge bg-light text-dark border">
                        {career}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Colleges */}
                <div className="mb-3">
                  <h6 className="text-muted small text-uppercase mb-2">
                    <FaGraduationCap className="me-1" /> Top Colleges
                  </h6>
                  <ul className="list-unstyled mb-0 small">
                    {rec.colleges.slice(0, 3).map((college, idx) => (
                      <li key={idx} className="mb-1">
                        <span className="text-primary">•</span> {college}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Skills */}
                <div>
                  <h6 className="text-muted small text-uppercase mb-2">
                    <FaLightbulb className="me-1" /> Key Skills
                  </h6>
                  <div className="d-flex flex-wrap gap-1">
                    {rec.skills.map((skill, idx) => (
                      <span key={idx} className="badge bg-success text-white">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CareerRecommendations;
