import React from 'react';

const AptitudeTest = () => {
  return (
    <div className="min-vh-100 bg-light" style={{ marginTop: '100px', padding: '20px' }}>
      <div className="container-fluid" style={{ maxWidth: '1200px' }}>
        <div className="card shadow">
          <div className="card-body p-5">
            <div className="text-center mb-5">
              <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-center mx-auto mb-4" style={{ width: '80px', height: '80px' }}>
                <i className="bi bi-graph-up fs-2"></i>
              </div>
              <h1 className="display-5 fw-bold text-dark mb-3">Aptitude Test</h1>
              <p className="text-muted lead">Test your skills and abilities to discover your strengths</p>
            </div>

            <div className="row">
              <div className="col-md-8 mx-auto">
                <div className="alert alert-info" role="alert">
                  <h4 className="alert-heading">Coming Soon!</h4>
                  <p>This Aptitude Test module is currently under development. It will include comprehensive assessments for:</p>
                  <hr />
                  <ul className="mb-0">
                    <li>Logical Reasoning</li>
                    <li>Numerical Ability</li>
                    <li>Verbal Skills</li>
                    <li>Spatial Awareness</li>
                    <li>Problem Solving</li>
                  </ul>
                </div>

                <div className="text-center mt-4">
                  <button className="btn btn-primary btn-lg me-3" disabled>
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
                          <p className="card-text">45-60 minutes of comprehensive testing</p>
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
                          <p className="card-text">50-60 multiple choice questions</p>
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
                          <p className="card-text">Detailed analysis with skill breakdown</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 mb-3">
                      <div className="card h-100 border-0 shadow-sm">
                        <div className="card-body">
                          <h5 className="card-title text-info">
                            <i className="bi bi-certificate me-2"></i>
                            Certificate
                          </h5>
                          <p className="card-text">Downloadable completion certificate</p>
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

export default AptitudeTest;
