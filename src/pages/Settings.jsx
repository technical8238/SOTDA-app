import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SettingsForm from '../components/SettingsForm.jsx';
import DeleteAccount from '../components/DeleteAccount.jsx';
import CouponCodeCard from '../components/CouponCodeCard.jsx';

const Settings = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [originalUserData, setOriginalUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [openSection, setOpenSection] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in
    const user = localStorage.getItem('currentUser');
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      const userData = JSON.parse(user);
      setTimeout(() => {
        setCurrentUser(userData);
        setOriginalUserData(userData);
      }, 0);
    } catch {
      setTimeout(() => setError('Failed to load user data'), 0);
    } finally {
      setTimeout(() => setLoading(false), 0);
    }
  }, [navigate]);

  const handleUpdateUser = (updatedData) => {
    try {
      // Update currentUser in localStorage
      localStorage.setItem('currentUser', JSON.stringify(updatedData));
      
      // Update in registeredUsers array
      const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const userIndex = registeredUsers.findIndex(u => u.email === updatedData.email);
      
      if (userIndex !== -1) {
        registeredUsers[userIndex] = { ...registeredUsers[userIndex], ...updatedData };
        localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
      }
      
      setCurrentUser(updatedData);
      setSuccess('Account updated successfully!');
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error('Update error:', err);
      setError('Failed to update account');
      setTimeout(() => setError(''), 3000);
    }
  };

  
  if (loading) {
    return (
      <div className="min-vh-100 bg-light d-flex align-items-center justify-content-center">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading settings...</p>
        </div>
      </div>
    );
  }

  if (error && !currentUser) {
    return (
      <div className="min-vh-100 bg-light d-flex align-items-center justify-content-center">
        <div className="text-center">
          <div className="alert alert-danger">
            {error}
          </div>
          <button 
            className="btn btn-primary" 
            onClick={() => navigate('/login')}
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100 bg-light" style={{ paddingTop: '100px' }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-8">
            {/* Header */}
            <div className="text-center mb-5">
              <h1 className="display-5 fw-bold text-dark mb-3">Settings</h1>
              <p className="text-muted">Manage your account settings and preferences</p>
            </div>

            {/* Success/Error Messages */}
            {success && (
              <div className="alert alert-success alert-dismissible fade show mb-4">
                <strong>Success!</strong> {success}
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => setSuccess('')}
                ></button>
              </div>
            )}

            {error && (
              <div className="alert alert-danger alert-dismissible fade show mb-4">
                <strong>Error!</strong> {error}
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => setError('')}
                ></button>
              </div>
            )}

            {/* Settings Sections */}
            <div className="settings-sections">
              
              {/* Update Your Account Section */}
              <div className="card mb-3">
                <div 
                  className="card-header bg-white py-3"
                  style={{ cursor: 'pointer' }}
                  onClick={() => setOpenSection(openSection === 'updateAccount' ? '' : 'updateAccount')}
                >
                  <div className="d-flex align-items-center">
                    <div className="me-3">
                      <span style={{ fontSize: '24px' }}>⚙️</span>
                    </div>
                    <div>
                      <h5 className="mb-1">Update Your Account</h5>
                      <p className="text-muted mb-0 small">Edit your personal information</p>
                    </div>
                  </div>
                </div>
                <div 
                  className={`card-body ${openSection === 'updateAccount' ? 'show' : 'hide'}`}
                  style={{
                    maxHeight: openSection === 'updateAccount' ? '2000px' : '0',
                    overflow: 'hidden',
                    transition: 'max-height 0.3s ease, opacity 0.3s ease',
                    opacity: openSection === 'updateAccount' ? '1' : '0'
                  }}
                >
                  <SettingsForm 
                    currentUser={currentUser} 
                    originalUserData={originalUserData}
                    onUpdateUser={handleUpdateUser}
                  />
                </div>
              </div>

              {/* know Your Unique Coupon Code Section */}
              <div className="card mb-3">
                <div 
                  className="card-header bg-white py-3"
                  style={{ cursor: 'pointer' }}
                  onClick={() => setOpenSection(openSection === 'couponCode' ? '' : 'couponCode')}
                >
                  <div className="d-flex align-items-center">
                    <div className="me-3">
                      <span style={{ fontSize: '24px' }}>🎫</span>
                    </div>
                    <div>
                      <h5 className="mb-1">know Your Unique Coupon Code</h5>
                      <p className="text-muted mb-0 small">View and copy your coupon code</p>
                    </div>
                  </div>
                </div>
                <div 
                  className={`card-body ${openSection === 'couponCode' ? 'show' : 'hide'}`}
                  style={{
                    maxHeight: openSection === 'couponCode' ? '2000px' : '0',
                    overflow: 'hidden',
                    transition: 'max-height 0.3s ease, opacity 0.3s ease',
                    opacity: openSection === 'couponCode' ? '1' : '0'
                  }}
                >
                  <CouponCodeCard currentUser={currentUser} />
                </div>
              </div>

              {/* Delete Your Account Section */}
              <div className="card mb-3">
                <div 
                  className="card-header bg-white py-3"
                  style={{ cursor: 'pointer' }}
                  onClick={() => setOpenSection(openSection === 'deleteAccount' ? '' : 'deleteAccount')}
                >
                  <div className="d-flex align-items-center">
                    <div className="me-3">
                      <span style={{ fontSize: '24px' }}>🗑️</span>
                    </div>
                    <div>
                      <h5 className="mb-1">Delete Your Account</h5>
                      <p className="text-muted mb-0 small">Permanently remove your account</p>
                    </div>
                  </div>
                </div>
                <div 
                  className={`card-body ${openSection === 'deleteAccount' ? 'show' : 'hide'}`}
                  style={{
                    maxHeight: openSection === 'deleteAccount' ? '2000px' : '0',
                    overflow: 'hidden',
                    transition: 'max-height 0.3s ease, opacity 0.3s ease',
                    opacity: openSection === 'deleteAccount' ? '1' : '0'
                  }}
                >
                  <DeleteAccount />
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
