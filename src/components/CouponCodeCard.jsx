import React, { useState, useEffect, useCallback } from 'react';

const CouponCodeCard = ({ currentUser }) => {
  const [searchEmail, setSearchEmail] = useState('');
  const [foundStudent, setFoundStudent] = useState(null);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const validateEmail = useCallback((email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }, []);

  const handleSearchStudent = useCallback((email) => {
    setError('');
    setSuccess('');
    setFoundStudent(null);
    
    if (!email || !validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setLoading(true);
    
    try {
      // Search in registeredUsers
      const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const student = registeredUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
      
      if (student) {
        setFoundStudent(student);
        setSuccess('Student found successfully!');
      } else {
        setError('No account found with this email');
      }
    } catch {
      setError('Error searching for student data');
    } finally {
      setLoading(false);
    }
  }, [validateEmail]);

  useEffect(() => {
    // If currentUser exists, pre-fill the search and find their data
    if (currentUser?.email) {
      setTimeout(() => setSearchEmail(currentUser.email), 0);
      setTimeout(() => handleSearchStudent(currentUser.email), 0);
    }
  }, [currentUser, handleSearchStudent]);

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSearchStudent(searchEmail);
  };

  const handleCopyCode = async () => {
    if (!foundStudent?.couponCode) return;
    
    try {
      await navigator.clipboard.writeText(foundStudent.couponCode);
      setCopied(true);
      
      // Reset copied state after 2 seconds
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = foundStudent.couponCode;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="coupon-code-card">
      {/* Email Search Form */}
      <div className="card border-primary mb-4">
        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">
            <i className="bi bi-search me-2"></i>
            Find Your Coupon Code
          </h5>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="searchEmail" className="form-label fw-semibold">
                <i className="bi bi-envelope me-2"></i>
                Enter your Email ID
              </label>
              <input
                type="email"
                className={`form-control ${error ? 'is-invalid' : ''}`}
                id="searchEmail"
                value={searchEmail}
                onChange={(e) => setSearchEmail(e.target.value)}
                placeholder="Enter your registered email address"
                disabled={loading}
                required
              />
              {error && (
                <div className="invalid-feedback d-block">
                  {error}
                </div>
              )}
            </div>
            
            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status">
                    <span className="visually-hidden">Searching...</span>
                  </span>
                  Searching...
                </>
              ) : (
                <>
                  <i className="bi bi-search me-2"></i>
                  Find My Coupon Code
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Success Message */}
      {success && (
        <div className="alert alert-success alert-dismissible fade show mb-4">
          <i className="bi bi-check-circle me-2"></i>
          {success}
          <button 
            type="button" 
            className="btn-close" 
            onClick={() => setSuccess('')}
          ></button>
        </div>
      )}

      {/* Student Found - Display Coupon Code */}
      {foundStudent && (
        <div className="card border-success">
          <div className="card-header bg-success text-white">
            <h5 className="mb-0">
              <i className="bi bi-ticket-perforated me-2"></i>
              Your Unique Coupon Code
            </h5>
          </div>
          <div className="card-body">
            {/* Student Information */}
            <div className="row mb-4">
              <div className="col-md-6">
                <p className="mb-2"><strong>Student Name:</strong> {foundStudent.fullName || foundStudent.name}</p>
                <p className="mb-2"><strong>Email:</strong> {foundStudent.email}</p>
              </div>
              <div className="col-md-6">
                <p className="mb-2"><strong>Phone:</strong> {foundStudent.phone || 'Not provided'}</p>
                <p className="mb-2"><strong>Institute:</strong> {foundStudent.institute || 'Not specified'}</p>
              </div>
            </div>

            {/* Coupon Code Display */}
            <div className="text-center mb-4">
              <div className="coupon-display d-inline-block p-4 bg-light border border-success rounded-3 position-relative">
                <div className="coupon-pattern position-absolute top-0 start-0 w-100 h-100 opacity-10">
                  <div className="h-100 w-100" style={{
                    backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, #198754 10px, #198754 20px)',
                    backgroundSize: '28px 28px'
                  }}></div>
                </div>
                <div className="position-relative">
                  <div className="text-muted small mb-2">Coupon Code</div>
                  <div className="coupon-code fs-2 fw-bold text-success mb-3" style={{ letterSpacing: '2px' }}>
                    {foundStudent.couponCode}
                  </div>
                  <div className="text-muted small">
                    Format: Name (3 letters) + Phone (last 4 digits)
                  </div>
                </div>
              </div>
            </div>

            {/* Copy Button */}
            <div className="text-center mb-4">
              <button
                className={`btn ${copied ? 'btn-success' : 'btn-primary'} btn-lg`}
                onClick={handleCopyCode}
              >
                {copied ? (
                  <>
                    <i className="bi bi-check-circle me-2"></i>
                    Copied!
                  </>
                ) : (
                  <>
                    <i className="bi bi-clipboard me-2"></i>
                    Copy Code
                  </>
                )}
              </button>
            </div>

            {/* Additional Actions */}
            <div className="d-flex justify-content-center gap-2">
              <button
                className="btn btn-outline-primary"
                onClick={() => navigator.share && navigator.share({
                  title: 'My SOTDA Coupon Code',
                  text: `My coupon code is: ${foundStudent.couponCode}`,
                  url: window.location.origin
                })}
              >
                <i className="bi bi-share me-2"></i>
                Share
              </button>
              <button
                className="btn btn-outline-secondary"
                onClick={() => {
                  const element = document.createElement('a');
                  element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(`SOTDA Coupon Code\n\nStudent: ${foundStudent.fullName || foundStudent.name}\nEmail: ${foundStudent.email}\nCode: ${foundStudent.couponCode}\nGenerated: ${foundStudent.createdAt ? new Date(foundStudent.createdAt).toLocaleString() : new Date().toLocaleString()}\n\nKeep this code safe!`));
                  element.setAttribute('download', `coupon-code-${foundStudent.couponCode}.txt`);
                  element.style.display = 'none';
                  document.body.appendChild(element);
                  element.click();
                  document.body.removeChild(element);
                }}
              >
                <i className="bi bi-download me-2"></i>
                Download
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CouponCodeCard;
