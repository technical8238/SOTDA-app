import { useNavigate } from "react-router-dom"

const About = () => {
  const navigate = useNavigate()

  const handleGetStarted = () => {
    navigate("/institute-search")
  }

  return (
    <div className="about-page main-content-wrapper" style={{ marginTop: '80px' }}>
      {/* Hero Section */}
      <section className="about-hero py-5 bg-gradient">
        <div className="container py-5">
          <div className="about-container">
            <div className="about-text">
              <h1 className="display-4 fw-bold mb-3 text-primary">About SOTDA</h1>
              <p className="lead mb-4 text-muted">
                SOTDA is a student career guidance platform that helps students after 10th, 12th, and graduation make the right career decisions using structured guidance and psychometric analysis.
              </p>
              <button className="btn btn-primary btn-lg" onClick={handleGetStarted}>
                Get Started
              </button>
            </div>
            <div className="about-logo">
              <div className="logo-display">
                <div className="logo-circle">
                  <span className="logo-text">SOTDA</span>
                </div>
                <p className="logo-tagline text-muted">Student Career Guidance</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="about-mission py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="card h-100 shadow border-0">
                <div className="card-body p-4">
                  <div className="mb-3">
                    <i className="fas fa-target fa-3x text-primary"></i>
                  </div>
                  <h3 className="card-title fw-bold mb-3">Our Mission</h3>
                  <ul className="list-unstyled">
                    <li className="mb-2">
                      <i className="fas fa-check-circle text-success me-2"></i>
                      Help students choose the right career path
                    </li>
                    <li className="mb-2">
                      <i className="fas fa-check-circle text-success me-2"></i>
                      Reduce confusion and uncertainty
                    </li>
                    <li className="mb-2">
                      <i className="fas fa-check-circle text-success me-2"></i>
                      Provide structured, data-driven guidance
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card h-100 shadow border-0">
                <div className="card-body p-4">
                  <div className="mb-3">
                    <i className="fas fa-eye fa-3x text-success"></i>
                  </div>
                  <h3 className="card-title fw-bold mb-3">Our Vision</h3>
                  <ul className="list-unstyled">
                    <li className="mb-2">
                      <i className="fas fa-star text-warning me-2"></i>
                      Become India'"'"'s leading career guidance platform
                    </li>
                    <li className="mb-2">
                      <i className="fas fa-star text-warning me-2"></i>
                      Help lakhs of students make informed decisions
                    </li>
                    <li className="mb-2">
                      <i className="fas fa-star text-warning me-2"></i>
                      Transform career planning in India
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Provide Section */}
      <section className="about-provide py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold">What We Provide</h2>
          <div className="row g-4">
            <div className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm border-0 text-center">
                <div className="card-body p-4">
                  <i className="fas fa-graduation-cap fa-3x text-primary mb-3"></i>
                  <h5 className="card-title fw-bold">Career Guidance</h5>
                  <p className="card-text text-muted">Professional guidance tailored to each student'"'"'s strengths and interests.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm border-0 text-center">
                <div className="card-body p-4">
                  <i className="fas fa-chart-pie fa-3x text-info mb-3"></i>
                  <h5 className="card-title fw-bold">Psychometric Reports</h5>
                  <p className="card-text text-muted">Comprehensive analysis of skills, interests, and personality traits.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm border-0 text-center">
                <div className="card-body p-4">
                  <i className="fas fa-database fa-3x text-success mb-3"></i>
                  <h5 className="card-title fw-bold">Student Data Management</h5>
                  <p className="card-text text-muted">Secure and organized management of student information and records.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm border-0 text-center">
                <div className="card-body p-4">
                  <i className="fas fa-school fa-3x text-warning mb-3"></i>
                  <h5 className="card-title fw-bold">School Integration</h5>
                  <p className="card-text text-muted">Seamless integration with schools and colleges for bulk operations.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm border-0 text-center">
                <div className="card-body p-4">
                  <i className="fas fa-lightbulb fa-3x text-danger mb-3"></i>
                  <h5 className="card-title fw-bold">Course Suggestions</h5>
                  <p className="card-text text-muted">Personalized recommendations based on analysis and preferences.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm border-0 text-center">
                <div className="card-body p-4">
                  <i className="fas fa-shield-alt fa-3x text-secondary mb-3"></i>
                  <h5 className="card-title fw-bold">Secure Access</h5>
                  <p className="card-text text-muted">Unique coupon codes for secure and private access to reports.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="about-how-works py-5">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold">How It Works</h2>
          <div className="row">
            <div className="col-lg-10 mx-auto">
              <div className="row g-4">
                <div className="col-md-6 col-lg-3">
                  <div className="step-card text-center">
                    <div className="step-number mb-3">1</div>
                    <h5 className="fw-bold mb-2">Student Takes Test</h5>
                    <p className="text-muted">Student takes the psychometric assessment test on our platform.</p>
                  </div>
                </div>
                <div className="col-md-6 col-lg-3">
                  <div className="step-card text-center">
                    <div className="step-number mb-3">2</div>
                    <h5 className="fw-bold mb-2">System Analyzes</h5>
                    <p className="text-muted">Our system analyzes skills, interests, and personality in depth.</p>
                  </div>
                </div>
                <div className="col-md-6 col-lg-3">
                  <div className="step-card text-center">
                    <div className="step-number mb-3">3</div>
                    <h5 className="fw-bold mb-2">Generates Report</h5>
                    <p className="text-muted">Comprehensive report is generated with career recommendations.</p>
                  </div>
                </div>
                <div className="col-md-6 col-lg-3">
                  <div className="step-card text-center">
                    <div className="step-number mb-3">4</div>
                    <h5 className="fw-bold mb-2">Unique Code Access</h5>
                    <p className="text-muted">Student gets unique coupon code to access report anytime.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="about-features py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold">Key Features</h2>
          <div className="row g-4">
            <div className="col-md-6">
              <div className="feature-item d-flex align-items-start mb-4">
                <div className="feature-icon me-3">
                  <i className="fas fa-key fa-2x text-primary"></i>
                </div>
                <div>
                  <h5 className="fw-bold">Unique Coupon Code System</h5>
                  <p className="text-muted">CN-SchoolCode-Class-StudentNumber format ensures easy identification and zero duplicates.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="feature-item d-flex align-items-start mb-4">
                <div className="feature-icon me-3">
                  <i className="fas fa-lock fa-2x text-success"></i>
                </div>
                <div>
                  <h5 className="fw-bold">Secure Data</h5>
                  <p className="text-muted">All student data is encrypted and securely stored with privacy controls.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="feature-item d-flex align-items-start mb-4">
                <div className="feature-icon me-3">
                  <i className="fas fa-bolt fa-2x text-warning"></i>
                </div>
                <div>
                  <h5 className="fw-bold">Fast Access</h5>
                  <p className="text-muted">Instant access to reports and recommendations using coupon code.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="feature-item d-flex align-items-start mb-4">
                <div className="feature-icon me-3">
                  <i className="fas fa-expand fa-2x text-info"></i>
                </div>
                <div>
                  <h5 className="fw-bold">Highly Scalable</h5>
                  <p className="text-muted">Built to handle thousands of students and schools simultaneously.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who Can Use Section */}
      <section className="about-who py-5">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold">Who Can Use SOTDA?</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 shadow-sm border-0 border-top border-primary">
                <div className="card-body text-center p-4">
                  <i className="fas fa-graduation-cap fa-3x text-primary mb-3"></i>
                  <h5 className="card-title fw-bold">Students</h5>
                  <p className="card-text text-muted">Get personalized career guidance and explore opportunities tailored to your strengths.</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 shadow-sm border-0 border-top border-success">
                <div className="card-body text-center p-4">
                  <i className="fas fa-school fa-3x text-success mb-3"></i>
                  <h5 className="card-title fw-bold">Schools & Colleges</h5>
                  <p className="card-text text-muted">Provide comprehensive career guidance to all students and improve outcomes.</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 shadow-sm border-0 border-top border-warning">
                <div className="card-body text-center p-4">
                  <i className="fas fa-users fa-3x text-warning mb-3"></i>
                  <h5 className="card-title fw-bold">Parents</h5>
                  <p className="card-text text-muted">Understand your child'"'"'s strengths and make informed decisions about their future.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="about-team py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold">Our Team</h2>
          <div className="row g-4">
            <div className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm border-0 text-center">
                <div className="team-avatar">
                  <i className="fas fa-user-circle fa-10x text-primary opacity-50"></i>
                </div>
                <div className="card-body">
                  <h5 className="card-title fw-bold">Rajesh Patel</h5>
                  <p className="text-primary mb-0">Founder & CEO</p>
                  <small className="text-muted">Career Counselor with 15+ years experience</small>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm border-0 text-center">
                <div className="team-avatar">
                  <i className="fas fa-user-circle fa-10x text-success opacity-50"></i>
                </div>
                <div className="card-body">
                  <h5 className="card-title fw-bold">Priya Sharma</h5>
                  <p className="text-success mb-0">Head of Operations</p>
                  <small className="text-muted">Education specialist and program designer</small>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm border-0 text-center">
                <div className="team-avatar">
                  <i className="fas fa-user-circle fa-10x text-info opacity-50"></i>
                </div>
                <div className="card-body">
                  <h5 className="card-title fw-bold">Amit Kumar</h5>
                  <p className="text-info mb-0">Lead Developer</p>
                  <small className="text-muted">Tech architect and full-stack developer</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="about-why py-5">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold">Why Choose SOTDA?</h2>
          <div className="row g-4">
            <div className="col-md-6 col-lg-3">
              <div className="why-card text-center">
                <div className="why-icon mb-3">
                  <i className="fas fa-user-check fa-2x text-primary"></i>
                </div>
                <h6 className="fw-bold">Easy to Use</h6>
                <p className="text-muted">Simple, intuitive interface that students and teachers can use easily.</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="why-card text-center">
                <div className="why-icon mb-3">
                  <i className="fas fa-chart-line fa-2x text-success"></i>
                </div>
                <h6 className="fw-bold">Accurate Reports</h6>
                <p className="text-muted">Science-based psychometric analysis with proven accuracy rates.</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="why-card text-center">
                <div className="why-icon mb-3">
                  <i className="fas fa-shield-alt fa-2x text-warning"></i>
                </div>
                <h6 className="fw-bold">Secure System</h6>
                <p className="text-muted">Enterprise-grade security with encrypted data and secure access.</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="why-card text-center">
                <div className="why-icon mb-3">
                  <i className="fas fa-star fa-2x text-info"></i>
                </div>
                <h6 className="fw-bold">Trusted Platform</h6>
                <p className="text-muted">Trusted by 500+ schools and 10,000+ students nationwide.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta py-5 bg-gradient">
        <div className="container">
          <div className="text-center">
            <h2 className="mb-4 fw-bold text-white">Start Your Career Journey Today</h2>
            <p className="lead mb-4 text-white">
              Make informed decisions about your future with SOTDA'"'"'s comprehensive guidance.
            </p>
            <button className="btn btn-light btn-lg fw-bold" onClick={handleGetStarted}>
              Get Started Now
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
