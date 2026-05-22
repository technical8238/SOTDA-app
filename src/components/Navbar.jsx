import { Link } from 'react-router-dom'

const Navbar = () => {

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container-fluid px-3 px-lg-4">
        <div className="d-flex justify-content-between align-items-center w-100">
          
          {/* Logo Section */}
          <Link to="/" className="navbar-brand d-flex align-items-center text-decoration-none">
            <div className="logo-wrapper d-flex align-items-center">
              <span className="logo-icon fs-3 me-2">🎓</span>
              <div className="logo-text">
                <h1 className="logo-title h4 mb-0 text-secondary fw-bold d-none d-md-block">SOTDA</h1>
                <h1 className="logo-title h5 mb-0 text-secondary fw-bold d-block d-md-none">SOTDA</h1>
                <p className="logo-subtitle small text-secondary mb-0 d-none d-lg-block">Your Career, Our Guidance</p>
              </div>
            </div>
          </Link>

          {/* Mobile Toggler */}
          <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span style={{ fontSize: '24px' }}>☰</span>
          </button>

          {/* Desktop Navigation */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <div className="d-flex align-items-center justify-content-between w-100">
              
              {/* Navigation Menu */}
              <ul className="navbar-nav d-none d-lg-flex">
                <li className="nav-item">
                  <Link to="/" className="nav-link text-dark fw-medium px-3 py-2 rounded-3 transition-all">Home</Link>
                </li>
                <li className="nav-item">
                  <Link to="/guidance/10th" className="nav-link text-dark fw-medium px-3 py-2 rounded-3 transition-all">Career Card</Link>
                </li>
                <li className="nav-item">
                  <Link to="/student" className="nav-link text-dark fw-medium px-3 py-2 rounded-3 transition-all">Student</Link>
                </li>
                <li className="nav-item">
                  <Link to="/career-test" className="nav-link text-dark fw-medium px-3 py-2 rounded-3 transition-all">Career Test</Link>
                </li>
                
                <li className="nav-item">
                  <Link to="/about" className="nav-link text-dark fw-medium px-3 py-2 rounded-3 transition-all">About</Link>
                </li>
                <li className="nav-item">
                  <Link to="/contact" className="nav-link text-dark fw-medium px-3 py-2 rounded-3 transition-all">Contact</Link>
                </li>
                <li className="nav-item">
                  <Link to="/settings" className="nav-link text-dark fw-medium px-3 py-2 rounded-3 transition-all">Settings</Link>
                </li>
              </ul>

              {/* Search Bar & Login */}
              <div className="d-flex align-items-center gap-3 ms-auto">
                
                {/* Modern Search Bar */}
                <div className="search-wrapper position-relative">
                  <input
                    type="text"
                    placeholder="Search courses, colleges..."
                    className="form-control search-input"
                  />
                  <button className="search-btn position-absolute end-0 top-0 h-100 d-flex align-items-center justify-content-center px-3" type="button">
                    <span>🔍</span>
                  </button>
                </div>

                {/* Modern Login Button */}
                <Link to="/login" className="btn btn-success btn-modern fw-semibold text-decoration-none d-flex align-items-center gap-2">
                  <span>🔐</span>
                  <span>Login</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
