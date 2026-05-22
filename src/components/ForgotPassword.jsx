import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import InputField from './InputField';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [formData, setFormData] = useState({
    email: ''
  });
  
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Check if email exists in registered users
  const checkEmailExists = (email) => {
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    return users.find(user => user.email === email);
  };

  // Validate individual field
  const validateField = (name, value) => {
    const newErrors = { ...errors };

    switch (name) {
      case 'email':
        if (!value || value.trim() === '') {
          newErrors.email = 'Email is required';
        } else if (!emailRegex.test(value)) {
          newErrors.email = 'Please enter a valid email address';
        } else if (!checkEmailExists(value)) {
          newErrors.email = 'This email is not registered in our system';
        } else {
          delete newErrors.email;
        }
        break;
      default:
        break;
    }

    setErrors(newErrors);
  };

  // Handle input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (touched[name]) {
      validateField(name, value);
    }
  };

  // Handle input blur
  const handleInputBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));
    validateField(name, value);
  };

  // Generate random password
  const generateRandomPassword = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
    let password = '';
    for (let i = 0; i < 8; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate all fields
    let newErrors = {};
    
    if (!formData.email || formData.email.trim() === '') {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    } else if (!checkEmailExists(formData.email)) {
      newErrors.email = 'This email is not registered in our system';
    }

    setErrors(newErrors);
    setTouched({ email: true });

    if (Object.keys(newErrors).length === 0) {
      setIsLoading(true);
      
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Generate new password and update user data
        const newPassword = generateRandomPassword();
        const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        const updatedUsers = users.map(user => {
          if (user.email === formData.email) {
            return { ...user, password: newPassword };
          }
          return user;
        });
        
        localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers));
        
        // Show success message
        setSuccessMessage(`A new password has been sent to ${formData.email}. Your temporary password is: ${newPassword}`);
        setShowSuccess(true);
        
        // Clear form
        setFormData({ email: '' });
        setTouched({ email: false });
        
      } catch (error) {
        setErrors({ general: 'Something went wrong. Please try again.' });
      } finally {
        setIsLoading(false);
      }
    }
  };

  // Handle back navigation
  const handleGoBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/login');
    }
  };

  // Handle back to login
  const handleBackToLogin = () => {
    navigate('/login');
  };

  return (
    <div className="forgot-password-page-modern main-content-wrapper">
      {/* Background Pattern */}
      <div className="login-background">
        <div className="bg-pattern"></div>
      </div>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-5 col-md-7">
            <div className="login-card">
              
              {/* Header Section */}
              <div className="d-flex justify-content-start mb-3">
                <button type="button" className="btn btn-link p-0 text-muted" onClick={handleGoBack}>
                  ← Back
                </button>
              </div>
              <div className="login-header text-center mb-4">
                <div className="logo-wrapper mb-4">
                  <div className="logo-icon">SOTDA</div>
                </div>
                <h2 className="login-title">Forgot Password</h2>
                <p className="login-subtitle">Enter your email to reset your password</p>
              </div>

              {/* Success Message */}
              {showSuccess && (
                <div className="alert alert-success alert-dismissible fade show mb-4">
                  <span className="alert-icon">{"\u2713"}</span>
                  <div>
                    <strong>Password Reset Successful!</strong><br/>
                    {successMessage}
                  </div>
                </div>
              )}

              {/* Error Message */}
              {errors.general && (
                <div className="alert alert-danger alert-dismissible fade show mb-4">
                  <span className="alert-icon">{"\u26a0"}</span>
                  {errors.general}
                </div>
              )}

              {/* Forgot Password Form */}
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <InputField
                    type="email"
                    name="email"
                    placeholder="Enter your registered email"
                    value={formData.email}
                    onChange={handleInputChange}
                    onBlur={handleInputBlur}
                    error={touched.email && errors.email}
                    label="Email Address"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="login-btn w-100 mb-4"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Sending Reset Link...
                    </>
                  ) : (
                    'Reset Password'
                  )}
                </button>

                {/* Back to Login */}
                <div className="text-center">
                  <button
                    type="button"
                    className="btn btn-link text-decoration-none"
                    onClick={handleBackToLogin}
                  >
                    ← Back to Login
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
