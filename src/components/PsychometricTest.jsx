import React from 'react';

const PsychometricTest = () => {
  return (
    <div className="min-vh-100 bg-light" style={{ marginTop: '100px', padding: '20px' }}>
      <div className="container-fluid" style={{ maxWidth: '1200px' }}>
        <div className="card shadow">
          <div className="card-body p-5">
            <div className="text-center mb-5">
              <div className="bg-success text-white rounded-circle d-flex align-items-center justify-center mx-auto mb-4" style={{ width: '80px', height: '80px' }}>
                <i className="bi bi-person-badge fs-2"></i>
              </div>
              <h1 className="display-5 fw-bold text-dark mb-3">Psychometric Test</h1>
              <p className="text-muted lead">Analyze your personality traits and behavioral patterns</p>
            </div>

            <div className="row">
              <div className="col-md-8 mx-auto">
                <div className="alert alert-success" role="alert">
                  <h4 className="alert-heading">Coming Soon!</h4>
                  <p>This Psychometric Test module is currently under development. It will include comprehensive assessments for:</p>
                  <hr />
                  <ul className="mb-0">
                    <li>Personality Type Analysis</li>
                    <li>Emotional Intelligence</li>
                    <li>Work Style Preferences</li>
                    <li>Leadership Qualities</li>
                    <li>Team Compatibility</li>
                  </ul>
                </div>

                <div className="text-center mt-4">
                  <button className="btn btn-success btn-lg me-3" disabled>
                    <i className="bi bi-play-circle me-2"></i>
                    Start Test
                  </button>
                  <button className="btn btn-outline-secondary btn-lg">
                    <i className="bi bi-info-circle me-2"></i>
                    Learn More
                  </button>
                </div>

                <div className="mt-5">
                  <h3 className="h4 mb-3">What to Expect:</h3>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <div className="card h-100 border-0 shadow-sm">
                        <div className="card-body">
                          <h5 className="card-title text-primary">
                            <i className="bi bi-clock-history me-2"></i>
                            Duration
                          </h5>
                          <p className="card-text">30-45 minutes of personality assessment</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 mb-3">
                      <div className="card h-100 border-0 shadow-sm">
                        <div className="card-body">
                          <h5 className="card-title text-success">
                            <i className="bi bi-question-circle me-2"></i>
                            Questions
                          </h5>
                          <p className="card-text">80-100 behavioral questions</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 mb-3">
                      <div className="card h-100 border-0 shadow-sm">
                        <div className="card-body">
                          <h5 className="card-title text-warning">
                            <i className="bi bi-trophy me-2"></i>
                            Results
                          </h5>
                          <p className="card-text">Detailed personality profile analysis</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 mb-3">
                      <div className="card h-100 border-0 shadow-sm">
                        <div className="card-body">
                          <h5 className="card-title text-info">
                            <i className="bi bi-certificate me-2"></i>
                            Report
                          </h5>
                          <p className="card-text">Comprehensive personality report</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5">
                  <h3 className="h4 mb-3">Assessment Areas:</h3>
                  <div className="row">
                    <div className="col-md-4 mb-3">
                      <div className="card border-0 shadow-sm h-100">
                        <div className="card-body text-center">
                          <i className="bi bi-person-heart fs-1 text-primary mb-3"></i>
                          <h6 className="card-title">Emotional Intelligence</h6>
                          <p className="card-text small">Understanding and managing emotions</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-4 mb-3">
                      <div className="card border-0 shadow-sm h-100">
                        <div className="card-body text-center">
                          <i className="bi bi-people fs-1 text-success mb-3"></i>
                          <h6 className="card-title">Social Skills</h6>
                          <p className="card-text small">Interpersonal communication abilities</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-4 mb-3">
                      <div className="card border-0 shadow-sm h-100">
                        <div className="card-body text-center">
                          <i className="bi bi-gear fs-1 text-warning mb-3"></i>
                          <h6 className="card-title">Work Style</h6>
                          <p className="card-text small">Preferred work environment</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PsychometricTest;
