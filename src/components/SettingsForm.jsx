import React, { useState, useEffect } from 'react';
import DeleteAccountDebug from './DeleteAccountDebug.jsx';
import DeleteAccountTest from './DeleteAccountTest.jsx';
import DeleteAccount from './DeleteAccount.jsx';

const SettingsForm = ({ currentUser, originalUserData, onUpdateUser }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (currentUser) {
      setTimeout(() => setFormData({
        fullName: currentUser.fullName || '',
        email: currentUser.email || '',
        phone: currentUser.phone || ''
      }), 0);
    }
  }, [currentUser]);

  const validateForm = () => {
    const newErrors = {};
    
    // Name validation
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Name is required';
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = 'Name must be at least 3 characters';
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    // Phone validation
    const phoneRegex = /^[0-9]{10}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Phone number must be 10 digits';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // Only allow numbers for phone field
    if (name === 'phone' && !/^\d*$/.test(value)) {
      return;
    }
    
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      onUpdateUser({
        ...currentUser,
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim()
      });
    } catch (error) {
      console.error('Update failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="settings-form">
      <form onSubmit={handleSubmit} className="needs-validation" noValidate>
        <div className="row">
          {/* Full Name Field */}
          <div className="col-md-12 mb-3">
            <label htmlFor="fullName" className="form-label fw-semibold">
              <i className="bi bi-person me-2"></i>Full Name
            </label>
            <input
              type="text"
              className={`form-control ${errors.fullName ? 'is-invalid' : ''}`}
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              placeholder="Enter your full name"
              disabled={isSubmitting}
              required
            />
            {errors.fullName && (
              <div className="invalid-feedback d-block">
                {errors.fullName}
              </div>
            )}
          </div>

          {/* Email Field */}
          <div className="col-md-12 mb-3">
            <label htmlFor="email" className="form-label fw-semibold">
              <i className="bi bi-envelope me-2"></i>Email Address
            </label>
            <input
              type="email"
              className={`form-control ${errors.email ? 'is-invalid' : ''}`}
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter your email address"
              disabled={isSubmitting}
              required
            />
            {errors.email && (
              <div className="invalid-feedback d-block">
                {errors.email}
              </div>
            )}
          </div>

          {/* Phone Field */}
          <div className="col-md-12 mb-4">
            <label htmlFor="phone" className="form-label fw-semibold">
              <i className="bi bi-telephone me-2"></i>Phone Number
            </label>
            <input
              type="tel"
              className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="Enter 10-digit phone number"
              maxLength="10"
              disabled={isSubmitting}
              required
            />
            {errors.phone && (
              <div className="invalid-feedback d-block">
                {errors.phone}
              </div>
            )}
            <div className="form-text">
              Enter 10-digit mobile number without country code
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="d-flex justify-content-end gap-2">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              // Reset form to original values from localStorage
              setFormData({
                fullName: originalUserData?.fullName || '',
                email: originalUserData?.email || '',
                phone: originalUserData?.phone || ''
              });
              setErrors({});
            }}
            disabled={isSubmitting}
          >
            <i className="bi bi-arrow-clockwise me-2"></i>
            Reset
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status">
                  <span className="visually-hidden">Loading...</span>
                </span>
                Updating...
              </>
            ) : (
              <>
                <i className="bi bi-check-circle me-2"></i>
                Update Account
              </>
            )}
          </button>
        </div>
      </form>

      {/* Info Box */}
      <div className="alert alert-info mt-4">
        <h6 className="alert-heading">
          <i className="bi bi-info-circle me-2"></i>Account Information
        </h6>
        <p className="mb-2">
          <strong>Registration Date:</strong> {currentUser?.createdAt ? new Date(currentUser.createdAt).toLocaleDateString() : 'N/A'}
        </p>
        <p className="mb-2">
          <strong>Institute:</strong> {currentUser?.institute || 'Not specified'}
        </p>
        <p className="mb-0">
          <small className="text-muted">
            Note: Updating your email will require you to use the new email for login.
          </small>
        </p>
      </div>
    </div>
  );
};

export default SettingsForm;
