import { Link } from 'react-router-dom'
import heroImg from '../assets/study girl.png'

const Home = () => {
  return (
    <div className="main-content-wrapper">
      {/* Hero Section */}
      <section className="hero-section bg-white py-3 py-md-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 order-2 order-lg-1">
              <h1 className="display-4 display-md-3 fw-bold text-secondary mb-3 mb-md-4">
                Find the Right <span className="text-success">Career Path</span> for You
              </h1>
              <p className="lead text-muted mb-3 mb-md-4 fs-6 fs-md-5">
                Your trusted platform for complete career guidance after 10th, 12th & Graduation.
                Explore courses, colleges and endless opportunities.
              </p>

              <div className="input-group input-group-lg mb-3 mb-md-4">
                <input
                  type="text"
                  placeholder="Search courses, colleges, exams..."
                  className="form-control"
                />
                <button className="btn btn-success">Search</button>
              </div>

              <div className="d-flex flex-column flex-sm-row align-items-start align-items-sm-center gap-2 gap-sm-3">
                <span className="fw-semibold small">Popular Searches:</span>
                <div className="d-flex flex-wrap gap-1 gap-sm-2">
                  <span className="badge bg-light text-dark border fs-6 fs-md-5">BCA</span>
                  <span className="badge bg-light text-dark border fs-6 fs-md-5">BTech</span>
                  <span className="badge bg-light text-dark border fs-6 fs-md-5">MBA</span>
                  <span className="badge bg-light text-dark border fs-6 fs-md-5">Medical</span>
                  <span className="badge bg-light text-dark border fs-6 fs-md-5">Design</span>
                  <span className="badge bg-light text-dark border fs-6 fs-md-5">Law</span>
                </div>
              </div>
            </div>

            <div className="col-lg-6 order-1 order-lg-2 mb-4 mb-lg-0">
              <div className="position-relative text-center">
                <div className="bg-success bg-opacity-10 rounded-pill position-absolute bottom-0 start-50 translate-middle-x w-75 d-none d-md-block" style={{height: '280px'}}></div>
                <img src={heroImg} alt="Student with books" className="img-fluid rounded-3 shadow-lg position-relative z-1" style={{maxHeight: '400px', objectFit: 'cover'}} />
                <div className="position-absolute top-0 end-0 fs-1 d-none d-md-block">💼</div>
                <div className="position-absolute bottom-25 start-0 fs-1 d-none d-md-block">📚</div>
                <div className="position-absolute top-50 end-0 fs-1 d-none d-md-block">📈</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Career Cards Section */}
      <section className="career-cards-section py-4 py-md-5 bg-white">
        <div className="container">
          <div className="text-center mb-4 mb-md-5">
            <h2 className="display-6 display-md-5 fw-bold text-secondary mb-3">Select Your Interest</h2>
            <p className="lead text-muted fs-6 fs-md-5">Choose your educational path and explore career opportunities</p>
          </div>
          
          <div className="row g-3 g-md-4 justify-content-center">
            <div className="col-12 col-sm-6 col-lg-4 mb-3 mb-md-0">
              <div className="card h-100 border-0 shadow-sm hover-lift career-card">
                <div className="card-body text-center p-3 p-md-4 bg-success bg-opacity-10">
                  <div className="career-icon-wrapper mb-3">
                    <div className="career-icon fs-2 fs-md-1">👥</div>
                  </div>
                  <h3 className="card-title h5 h-md-4 text-secondary mb-2">10th Standard</h3>
                  <p className="card-text text-muted small fs-6 fs-md-5 mb-3">Discover best streams and courses after 10th standard.</p>
                  <div className="d-grid gap-2">
                    <Link to="/guidance/after10" className="btn btn-success btn-sm btn-md position-relative w-100">
                      Explore Now 
                      <span className="btn-arrow ms-1">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-lg-4 mb-3 mb-md-0">
              <div className="card h-100 border-0 shadow-sm hover-lift career-card">
                <div className="card-body text-center p-3 p-md-4 bg-primary bg-opacity-10">
                  <div className="career-icon-wrapper mb-3">
                    <div className="career-icon fs-2 fs-md-1">🎯</div>
                  </div>
                  <h3 className="card-title h5 h-md-4 text-secondary mb-2">12th Standard</h3>
                  <p className="card-text text-muted small fs-6 fs-md-5 mb-3">Find top courses and career paths after 12th standard.</p>
                  <div className="d-grid gap-2">
                    <Link to="/guidance/after12" className="btn btn-primary btn-sm btn-md position-relative w-100">
                      Explore Now 
                      <span className="btn-arrow ms-1">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-lg-4 mb-3 mb-md-0">
              <div className="card h-100 border-0 shadow-sm hover-lift career-card">
                <div className="card-body text-center p-3 p-md-4 bg-info bg-opacity-10">
                  <div className="career-icon-wrapper mb-3">
                    <div className="career-icon fs-2 fs-md-1">🎓</div>
                  </div>
                  <h3 className="card-title h5 h-md-4 text-secondary mb-2">Graduation</h3>
                  <p className="card-text text-muted small fs-6 fs-md-5 mb-3">Explore advanced courses and career opportunities.</p>
                  <div className="d-grid gap-2">
                    <Link to="/guidance/graduation" className="btn btn-info btn-sm btn-md position-relative w-100">
                      Explore Now 
                      <span className="btn-arrow ms-1">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional career options row */}
          <div className="row g-3 g-md-4 justify-content-center mt-3 mt-md-4">
            <div className="col-12 col-sm-6 col-lg-4 mb-3 mb-md-0">
              <div className="card h-100 border-0 shadow-sm hover-lift career-card">
                <div className="card-body text-center p-3 p-md-4 bg-warning bg-opacity-10">
                  <div className="career-icon-wrapper mb-3">
                    <div className="career-icon fs-2 fs-md-1">💼</div>
                  </div>
                  <h3 className="card-title h5 h-md-4 text-secondary mb-2">Professional Courses</h3>
                  <p className="card-text text-muted small fs-6 fs-md-5 mb-3">Short-term professional and skill development courses.</p>
                  <div className="d-grid gap-2">
                    <button className="btn btn-warning btn-sm btn-md position-relative w-100">
                      Explore Now 
                      <span className="btn-arrow ms-1">→</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-lg-4 mb-3 mb-md-0">
              <div className="card h-100 border-0 shadow-sm hover-lift career-card">
                <div className="card-body text-center p-3 p-md-4 bg-danger bg-opacity-10">
                  <div className="career-icon-wrapper mb-3">
                    <div className="career-icon fs-2 fs-md-1">🎨</div>
                  </div>
                  <h3 className="card-title h5 h-md-4 text-secondary mb-2">Creative Arts</h3>
                  <p className="card-text text-muted small fs-6 fs-md-5 mb-3">Explore creative fields like design, arts, and media.</p>
                  <div className="d-grid gap-2">
                    <button className="btn btn-danger btn-sm btn-md position-relative w-100">
                      Explore Now 
                      <span className="btn-arrow ms-1">→</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-lg-4 mb-3 mb-md-0">
              <div className="card h-100 border-0 shadow-sm hover-lift career-card">
                <div className="card-body text-center p-3 p-md-4 bg-secondary bg-opacity-10">
                  <div className="career-icon-wrapper mb-3">
                    <div className="career-icon fs-2 fs-md-1">🔬</div>
                  </div>
                  <h3 className="card-title h5 h-md-4 text-secondary mb-2">Science & Research</h3>
                  <p className="card-text text-muted small fs-6 fs-md-5 mb-3">Pursue careers in science, research, and innovation.</p>
                  <div className="d-grid gap-2">
                    <button className="btn btn-secondary btn-sm btn-md position-relative w-100">
                      Explore Now 
                      <span className="btn-arrow ms-1">→</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section py-4 py-md-5 bg-white">
        <div className="container">
          <div className="row g-3 g-md-4">
            <div className="col-md-6 col-lg-3 mb-3 mb-md-0">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-3 p-md-4">
                  <div className="fs-2 fs-md-1 mb-3 text-success">💬</div>
                  <h3 className="card-title h6 h-md-5 text-secondary">Ask Your Doubt</h3>
                  <p className="card-text text-muted small fs-6 fs-md-5">Get answers to your questions from experts and the community.</p>
                  <button className="btn btn-outline-success btn-sm">Ask Question</button>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-3 mb-3 mb-md-0">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-3 p-md-4">
                  <div className="fs-2 fs-md-1 mb-3 text-secondary">⚖️</div>
                  <h3 className="card-title h6 h-md-5 text-secondary">Compare Colleges</h3>
                  <p className="card-text text-muted small fs-6 fs-md-5">Compare colleges based on fees, placement, courses and more.</p>
                  <button className="btn btn-outline-primary btn-sm">Compare Now</button>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-3 mb-3 mb-md-0">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-3 p-md-4">
                  <div className="fs-2 fs-md-1 mb-3 text-warning">🔖</div>
                  <h3 className="card-title h6 h-md-5 text-secondary">Save Your Choices</h3>
                  <p className="card-text text-muted small fs-6 fs-md-5">Bookmark your favorite courses and colleges for later.</p>
                  <button className="btn btn-outline-warning btn-sm">View Bookmarks</button>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-3 mb-3 mb-md-0">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-3 p-md-4">
                  <div className="fs-2 fs-md-1 mb-3 text-info">📊</div>
                  <h3 className="card-title h6 h-md-5 text-secondary">Student Reports</h3>
                  <p className="card-text text-muted small fs-6 fs-md-5">Access detailed student reports with psychometric analysis.</p>
                  <Link to="/institute-search" className="btn btn-outline-info btn-sm">Get Report</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section py-4 py-md-5 bg-white text-dark">
        <div className="container">
          <div className="row text-center">
            <div className="col-6 col-md-3 mb-3 mb-md-4">
              <div className="stat-item">
                <div className="fs-2 fs-md-1 mb-2">👥</div>
                <div className="h4 h-md-3 fw-bold text-success">10,000+</div>
                <div className="small small-md">Students Guided</div>
              </div>
            </div>

            <div className="col-6 col-md-3 mb-3 mb-md-4">
              <div className="stat-item">
                <div className="fs-2 fs-md-1 mb-2">🏫</div>
                <div className="h4 h-md-3 fw-bold text-success">500+</div>
                <div className="small small-md">Colleges Listed</div>
              </div>
            </div>

            <div className="col-6 col-md-3 mb-3 mb-md-4">
              <div className="stat-item">
                <div className="fs-2 fs-md-1 mb-2">📖</div>
                <div className="h4 h-md-3 fw-bold text-success">1000+</div>
                <div className="small small-md">Courses Available</div>
              </div>
            </div>

            <div className="col-6 col-md-3 mb-3 mb-md-4">
              <div className="stat-item">
                <div className="fs-2 fs-md-1 mb-2">🏆</div>
                <div className="h4 h-md-3 fw-bold text-success">50+</div>
                <div className="small small-md">Career Options</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
