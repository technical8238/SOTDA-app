import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

const DeleteAccountDebug = () => {
  const [searchEmail, setSearchEmail] = useState('');
  const [foundStudent, setFoundStudent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const navigate = useNavigate();

  console.log('DeleteAccountDebug component rendered');

  const validateEmail = useCallback((email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }, []);

  const handleSearchStudent = useCallback((email) => {
    console.log('Searching for student with email:', email);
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
      console.log('Registered users found:', registeredUsers.length);
      const student = registeredUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
      
      if (student) {
        console.log('Student found:', student);
        setFoundStudent(student);
        setSuccess('Student found successfully!');
      } else {
        console.log('No student found with email:', email);
        setError('No account found with this email');
      }
    } catch (err) {
      console.error('Error searching for student:', err);
      setError('Error searching for student data');
    } finally {
      setLoading(false);
    }
  }, [validateEmail]);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted with email:', searchEmail);
    handleSearchStudent(searchEmail);
  };

  const handleDeleteClick = () => {
    console.log('Delete button clicked');
    setShowDeleteConfirmation(true);
  };

  const handleCancelDelete = () => {
    console.log('Cancel delete clicked');
    setShowDeleteConfirmation(false);
  };

  const handleConfirmDelete = async () => {
    if (!foundStudent) return;
    
    console.log('Confirming delete for:', foundStudent.email);
    setIsDeleting(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Remove from registeredUsers
      const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const filteredUsers = registeredUsers.filter(u => u.email !== foundStudent.email);
      localStorage.setItem('registeredUsers', JSON.stringify(filteredUsers));
      
      // Remove from currentUser if it matches
      const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
      if (currentUser.email === foundStudent.email) {
        localStorage.removeItem('currentUser');
      }
      
      // Show success message
      setSuccess('Account deleted successfully');
      
      // Redirect to login after 2 seconds
      setTimeout(() => {
        navigate('/login');
      }, 2000);
      
    } catch (err) {
      console.error('Error deleting account:', err);
      setError('Failed to delete account');
      setIsDeleting(false);
    }
  };

  const handleReset = () => {
    console.log('Reset clicked');
    setSearchEmail('');
    setFoundStudent(null);
    setError('');
    setSuccess('');
    setShowDeleteConfirmation(false);
  };

  return (
    <div className="delete-account-section">
      <h2 className="text-danger mb-4">DeleteAccount Debug Component</h2>
      
      {/* Email Search Form */}
      <div className="card border-danger mb-4">
        <div className="card-header bg-danger text-white">
          <h5 className="mb-0">
            <i className="bi bi-trash3 me-2"></i>
            Delete Your Account (Debug)
          </h5>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="deleteEmail" className="form-label fw-semibold">
                <i className="bi bi-envelope me-2"></i>
                Enter your Email ID to delete account
              </label>
              <input
                type="email"
                className={`form-control ${error ? 'is-invalid' : ''}`}
                id="deleteEmail"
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
            
            <div className="d-flex gap-2">
              <button
                type="submit"
                className="btn btn-danger"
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
                    Find My Account
                  </>
                )}
              </button>
              
              {foundStudent && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleReset}
                >
                  <i className="bi bi-x-circle me-2"></i>
                  Clear
                </button>
              )}
            </div>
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

      {/* Student Found - Display Details */}
      {foundStudent && !showDeleteConfirmation && (
        <div className="card border-warning">
          <div className="card-header bg-warning text-dark">
            <h5 className="mb-0">
              <i className="bi bi-person-exclamation me-2"></i>
              Account Found - Confirm Deletion
            </h5>
          </div>
          <div className="card-body">
            {/* Warning Alert */}
            <div className="alert alert-danger" role="alert">
              <h6 className="alert-heading">
                <i className="bi bi-exclamation-triangle-fill me-2"></i>
                Danger Zone
              </h6>
              <p className="mb-2">
                <strong>This action cannot be undone.</strong> Deleting your account will permanently remove:
              </p>
              <ul className="mb-0 small">
                <li>Your personal information and profile data</li>
                <li>Your test results and assessment history</li>
                <li>Your progress and saved data</li>
                <li>Your coupon code and associated records</li>
              </ul>
            </div>

            {/* Student Details */}
            <div className="row mb-4">
              <div className="col-md-6">
                <h6 className="text-primary mb-3">Personal Information</h6>
                <p className="mb-2"><strong>Name:</strong> {foundStudent.fullName || foundStudent.name}</p>
                <p className="mb-2"><strong>Email:</strong> {foundStudent.email}</p>
                <p className="mb-2"><strong>Phone:</strong> {foundStudent.phone || 'Not provided'}</p>
                <p className="mb-2"><strong>Institute:</strong> {foundStudent.institute || 'Not specified'}</p>
              </div>
              <div className="col-md-6">
                <h6 className="text-primary mb-3">Account Information</h6>
                <p className="mb-2"><strong>Coupon Code:</strong> <span className="badge bg-success">{foundStudent.couponCode}</span></p>
                <p className="mb-2"><strong>Test Status:</strong> <span className="badge bg-info">{foundStudent.testStatus || 'Not Attempted'}</span></p>
                <p className="mb-2"><strong>Registration Date:</strong> {foundStudent.createdAt ? new Date(foundStudent.createdAt).toLocaleDateString() : 'N/A'}</p>
                <p className="mb-2"><strong>Last Updated:</strong> {foundStudent.updatedAt ? new Date(foundStudent.updatedAt).toLocaleDateString() : 'N/A'}</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="d-flex justify-content-between">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleReset}
              >
                <i className="bi bi-x-circle me-2"></i>
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleDeleteClick}
              >
                <i className="bi bi-trash3 me-2"></i>
                Delete Account
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirmation && (
        <div className="card border-danger">
          <div className="card-header bg-danger text-white">
            <h5 className="mb-0">
              <i className="bi bi-shield-exclamation me-2"></i>
              Final Confirmation Required
            </h5>
          </div>
          <div className="card-body">
            <div className="mb-4">
              <p className="text-danger fw-bold">
                <strong>WARNING:</strong> This action is permanent and cannot be reversed.
              </p>
              <p>
                Are you absolutely sure you want to delete the account for <strong>{foundStudent?.email}</strong>?
              </p>
              <p className="text-muted small">
                This will permanently remove all data associated with this account.
              </p>
            </div>

            <div className="d-flex justify-content-between">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCancelDelete}
                disabled={isDeleting}
              >
                <i className="bi bi-x-circle me-2"></i>
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleConfirmDelete}
                disabled={isDeleting}
              >
                {isDeleting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status">
                      <span className="visually-hidden">Deleting...</span>
                    </span>
                    Deleting...
                  </>
                ) : (
                  <>
                    <i className="bi bi-trash3 me-2"></i>
                    Yes, Delete Account
                  </>
                )}
              </button>
            </div>

            {/* Additional Information */}
            <div className="mt-4 p-3 bg-light rounded">
              <h6>What happens after deletion:</h6>
              <ul className="small mb-0">
                <li>You will be immediately logged out</li>
                <li>You will be redirected to the login page</li>
                <li>All your data will be permanently erased</li>
                <li>You will need to create a new account to use our services again</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeleteAccountDebug;
