import React from 'react';
import './PsychometricReport.css';

const PsychometricReport = ({ reportData }) => {
  if (!reportData) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary mb-3" role="status" aria-hidden="true"></div>
        <h4 className="text-muted">Loading Report...</h4>
      </div>
    );
  }

  const getProgressBarColor = (score) => {
    if (score >= 80) return 'bg-success';
    if (score >= 60) return 'bg-info';
    if (score >= 40) return 'bg-warning';
    return 'bg-danger';
  };

  const getScoreLevel = (score) => {
    if (score >= 80) return 'Excellent';
    if (score >= 70) return 'Good';
    if (score >= 60) return 'Average';
    return 'Below Average';
  };

  return (
    <div className="psychometric-report">
      {/* Action Buttons */}
      <div className="report-actions mb-4">
        <button className="btn btn-primary me-2" onClick={() => window.print()}>
          <i className="fas fa-print me-2"></i>Print Report
        </button>
        <button className="btn btn-success" onClick={() => alert('PDF download functionality would be implemented here')}>
          <i className="fas fa-download me-2"></i>Download PDF
        </button>
      </div>

      {/* SECTION 1: Header */}
      <div className="report-header card mb-4">
        <div className="card-body text-center">
          <h2 className="report-title">Student Psychometric Report</h2>
          <div className="student-info-header">
            <h3 className="student-name">{reportData.studentName}</h3>
            <p className="student-grade">Grade: {reportData.grade}</p>
            <p className="test-code">Test Code: {reportData.testCode}</p>
          </div>
        </div>
      </div>

      {/* SECTION 2: Summary of Results */}
      <div className="summary-section card mb-4">
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">Summary of Results</h4>
        </div>
        <div className="card-body">
          <div className="row">
            <div className="col-md-4">
              <h6>Top Recommended Clusters</h6>
              <ul className="list-unstyled">
                {reportData.topRecommendedClusters?.map((cluster, index) => (
                  <li key={index} className="mb-2">
                    <i className="fas fa-star text-warning me-2"></i>
                    {cluster}
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-md-4">
              <h6>Recommended Streams</h6>
              <ul className="list-unstyled">
                {reportData.recommendedStreams?.map((stream, index) => (
                  <li key={index} className="mb-2">
                    <i className="fas fa-check-circle text-success me-2"></i>
                    {stream}
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-md-4">
              <h6>Top 3 Areas</h6>
              <div className="mb-2">
                <strong>Interests:</strong>
                <ul className="list-unstyled ms-3">
                  {reportData.top3Interests?.map((interest, index) => (
                    <li key={index}>&bull; {interest}</li>
                  ))}
                </ul>
              </div>
              <div className="mb-2">
                <strong>Abilities:</strong>
                <ul className="list-unstyled ms-3">
                  {reportData.top3Abilities?.map((ability, index) => (
                    <li key={index}>&bull; {ability}</li>
                  ))}
                </ul>
              </div>
              <div>
                <strong>Work Style:</strong>
                <ul className="list-unstyled ms-3">
                  {reportData.top3WorkStyles?.map((style, index) => (
                    <li key={index}>&bull; {style}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: Interest Assessment */}
      <div className="interest-section card mb-4">
        <div className="card-header bg-info text-white">
          <h4 className="mb-0">Interest Assessment</h4>
        </div>
        <div className="card-body">
          <div className="row">
            {Object.entries(reportData.interest || {}).map(([key, value]) => (
              <div key={key} className="col-md-6 mb-3">
                <div className="interest-item">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="interest-name">{key}</span>
                    <span className="interest-score">{value.score}%</span>
                  </div>
                  <div className="progress">
                    <div 
                      className={`progress-bar ${getProgressBarColor(value.score)}`}
                      style={{ width: `${value.score}%` }}
                    ></div>
                  </div>
                  <small className="text-muted">{getScoreLevel(value.score)}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 4: Abilities Assessment */}
      <div className="abilities-section card mb-4">
        <div className="card-header bg-success text-white">
          <h4 className="mb-0">Abilities Assessment</h4>
        </div>
        <div className="card-body">
          <div className="row">
            {Object.entries(reportData.abilities || {}).map(([key, value]) => (
              <div key={key} className="col-md-6 mb-3">
                <div className="ability-item">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="ability-name">{key}</span>
                    <span className="ability-score">{value.score}%</span>
                  </div>
                  <div className="progress">
                    <div 
                      className={`progress-bar ${getProgressBarColor(value.score)}`}
                      style={{ width: `${value.score}%` }}
                    ></div>
                  </div>
                  <small className="text-muted">{getScoreLevel(value.score)}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 5: Work Style Assessment */}
      <div className="workstyle-section card mb-4">
        <div className="card-header bg-warning text-white">
          <h4 className="mb-0">Work Style Assessment</h4>
        </div>
        <div className="card-body">
          <div className="row">
            {Object.entries(reportData.workStyle || {}).map(([key, value]) => (
              <div key={key} className="col-md-6 mb-3">
                <div className="workstyle-item">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="workstyle-name">{key}</span>
                    <span className="workstyle-score">{value.score}%</span>
                  </div>
                  <div className="progress">
                    <div 
                      className={`progress-bar ${getProgressBarColor(value.score)}`}
                      style={{ width: `${value.score}%` }}
                    ></div>
                  </div>
                  <small className="text-muted">{getScoreLevel(value.score)}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 6: Recommended Clusters */}
      <div className="clusters-section card mb-4">
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">Recommended Clusters</h4>
        </div>
        <div className="card-body">
          <div className="row">
            {reportData.clusters?.map((cluster, index) => (
              <div key={index} className="col-md-4 mb-4">
                <div className="cluster-card card h-100">
                  <div className="card-body">
                    <h5 className="cluster-name">{cluster.name}</h5>
                    <div className="cluster-percentage mb-3">
                      <span className="badge bg-primary fs-6">{cluster.percentage}% Match</span>
                    </div>
                    <p className="cluster-description">{cluster.description}</p>
                    
                    <div className="mb-3">
                      <h6>Top Pathways:</h6>
                      {cluster.topPathways?.map((pathway, pIndex) => (
                        <div key={pIndex} className="pathway-item d-flex justify-content-between align-items-center mb-2">
                          <span>{pathway.name}</span>
                          <span className="badge bg-secondary">{pathway.percentage}%</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mb-3">
                      <h6>Subject Streams:</h6>
                      <div className="subject-streams">
                        {cluster.subjectStreams?.map((stream, sIndex) => (
                          <span key={sIndex} className="badge bg-light text-dark me-2 mb-2">{stream}</span>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h6>Subject Choices:</h6>
                      <div className="subject-choices">
                        {cluster.subjectChoices?.map((choice, cIndex) => (
                          <span key={cIndex} className="badge bg-info me-2 mb-2">{choice}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 7: Other Recommended Pathways */}
      <div className="pathways-section card mb-4">
        <div className="card-header bg-secondary text-white">
          <h4 className="mb-0">Other Recommended Pathways</h4>
        </div>
        <div className="card-body">
          <div className="row">
            {reportData.pathways?.map((pathway, index) => (
              <div key={index} className="col-md-6 mb-3">
                <div className="pathway-item card">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <h5 className="pathway-name mb-0">{pathway.name}</h5>
                      <span className="badge bg-primary">{pathway.percentage}%</span>
                    </div>
                    <p className="pathway-description text-muted mb-0">{pathway.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 8: Career Path Ratings */}
      <div className="career-paths-section card mb-4">
        <div className="card-header bg-dark text-white">
          <h4 className="mb-0">Career Path Ratings</h4>
        </div>
        <div className="card-body">
          <div className="row">
            {reportData.careerPaths?.map((careerPath, index) => (
              <div key={index} className="col-md-6 mb-4">
                <div className="career-path-card">
                  <h5 className="career-path-category">{careerPath.category}</h5>
                  <div className="career-rating mb-3">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span>Rating:</span>
                      <span className="badge bg-success">{careerPath.rating}%</span>
                    </div>
                    <div className="progress">
                      <div 
                        className="progress-bar bg-success"
                        style={{ width: `${careerPath.rating}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="career-paths-list">
                    <h6>Recommended Careers:</h6>
                    <ul className="list-unstyled">
                      {careerPath.paths?.map((path, pIndex) => (
                        <li key={pIndex} className="mb-1">
                          <i className="fas fa-briefcase text-primary me-2"></i>
                          {path}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PsychometricReport;
