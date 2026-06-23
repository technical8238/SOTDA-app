import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from './InputField';
import { institutes } from '../data';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    institute: '',
    email: '',
    fullName: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [filteredInstitutes, setFilteredInstitutes] = useState(institutes);
  const [instituteSearch, setInstituteSearch] = useState('');

  // Email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  // Phone validation - Indian phone format
  const phoneRegex = /^[0-9]{10}$/;

  // Filter institutes based on search
  const handleInstituteSearch = (value) => {
    setInstituteSearch(value);
    const filtered = institutes.filter(inst =>
      inst.name.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredInstitutes(filtered);
  };

  // Check if email already registered in localStorage
  const checkEmailExists = (email) => {
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    return users.some(user => user.email === email);
  };

  // Validate individual field
  const validateField = (name, value) => {
    const newErrors = { ...errors };

    switch (name) {
      case 'institute':
        if (!value || value.trim() === '') {
          newErrors.institute = 'Please select an institute';
        } else {
          delete newErrors.institute;
        }
        break;

      case 'email':
        if (!value || value.trim() === '') {
          newErrors.email = 'Email is required';
        } else if (!emailRegex.test(value)) {
          newErrors.email = 'Please enter a valid email address';
        } else {
          // Check if email already registered in localStorage
          if (checkEmailExists(value)) {
            newErrors.email = 'This email is already registered';
          } else {
            delete newErrors.email;
          }
        }
        break;

      case 'fullName':
        if (!value || value.trim() === '') {
          newErrors.fullName = 'Full name is required';
        } else if (value.trim().length < 3) {
          newErrors.fullName = 'Full name must be at least 3 characters';
        } else {
          delete newErrors.fullName;
        }
        break;

      case 'phone':
        if (!value || value.trim() === '') {
          newErrors.phone = 'Phone number is required';
        } else if (!phoneRegex.test(value)) {
          newErrors.phone = 'Phone number must be 10 digits';
        } else {
          delete newErrors.phone;
        }
        break;

      case 'password':
        if (!value || value.trim() === '') {
          newErrors.password = 'Password is required';
        } else if (value.length < 6) {
          newErrors.password = 'Password must be at least 6 characters';
        } else {
          delete newErrors.password;
        }
        // Check confirm password match
        if (formData.confirmPassword && value !== formData.confirmPassword) {
          newErrors.confirmPassword = 'Passwords do not match';
        } else if (formData.confirmPassword && value === formData.confirmPassword && !newErrors.password) {
          delete newErrors.confirmPassword;
        }
        break;

      case 'confirmPassword':
        if (!value || value.trim() === '') {
          newErrors.confirmPassword = 'Please confirm your password';
        } else if (value !== formData.password) {
          newErrors.confirmPassword = 'Passwords do not match';
        } else {
          delete newErrors.confirmPassword;
        }
        break;

      default:
        break;
    }

    setErrors(newErrors);
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'phone') {
      // Only allow numbers
      if (!/^\d*$/.test(value)) return;
    }

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Real-time validation
    if (touched[name]) {
      validateField(name, value);
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));
    validateField(name, formData[name]);
  };

  const handleInstituteSelect = (instituteName) => {
    setFormData(prev => ({
      ...prev,
      institute: instituteName
    }));
    setInstituteSearch(instituteName);
    setFilteredInstitutes([]);
    validateField('institute', instituteName);
    setTouched(prev => ({
      ...prev,
      institute: true
    }));
  };

  const isFormValid = () => {
    const hasAllFields = formData.institute &&
      formData.email &&
      formData.fullName &&
      formData.phone &&
      formData.password &&
      formData.confirmPassword;
    
    const hasNoErrors = Object.keys(errors).length === 0;
    
    // Debug logging
    console.log('Form validation check:', {
      hasAllFields,
      hasNoErrors,
      errors,
      formData
    });
    
    return hasAllFields && hasNoErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Mark all fields as touched
    setTouched({
      institute: true,
      email: true,
      fullName: true,
      phone: true,
      password: true,
      confirmPassword: true
    });

    // Validate all fields
    Object.keys(formData).forEach(field => {
      validateField(field, formData[field]);
    });

    // Check if form is valid after validation
    setTimeout(() => {
      if (isFormValid() && Object.keys(errors).length === 0) {
        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
          // Get existing users from localStorage
          const existingUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
          
          // Create new user object
          const newUser = {
            id: 'user' + Date.now(),
            email: formData.email,
            password: formData.password, // In real app, this would be hashed
            fullName: formData.fullName,
            phone: formData.phone,
            institute: formData.institute,
            createdAt: new Date().toISOString(),
            isLoggedIn: false
          };

          // Save to localStorage
          const updatedUsers = [...existingUsers, newUser];
          localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers));
          
          console.log('New user created and saved to localStorage:', newUser);
          
          setIsLoading(false);
          setShowSuccess(true);

          // Redirect to login after 2 seconds
          setTimeout(() => {
            navigate('/login', {
              state: {
                email: formData.email,
                message: 'Registration successful! Please log in with your credentials.'
              }
            });
          }, 2000);
        }, 1500);
      } else {
        console.log('Form validation failed:', errors);
        console.log('Form data:', formData);
        console.log('Is form valid:', isFormValid());
      }
    }, 100);
  };

  return (
    <div className="register-page-modern main-content-wrapper">
      {/* Background Pattern */}
      <div className="login-background">
        <div className="bg-pattern"></div>
      </div>

      {/* Main Container */}
      <div className="container">
        <div className="row justify-content-center align-items-center min-vh-100">
          <div className="col-12 col-md-8 col-lg-6 col-xl-5">
            
            {/* Register Card */}
            <div className="login-card">
              
              {/* Header Section */}
              <div className="login-header text-center mb-4">
                <div className="logo-wrapper mb-3">
                  <div className="logo-icon">SOTDA</div>
                </div>
                <h2 className="login-title">Create Account</h2>
                <p className="login-subtitle">Join SOTDA to access career guidance</p>
              </div>

              {/* Success Alert */}
              {showSuccess && (
                <div className="alert alert-success alert-dismissible fade show mb-4">
                  <span className="alert-icon">{"\u2713"}</span>
                  Your account has been created. Redirecting to login...
                </div>
              )}

              {/* Register Form */}
              <form onSubmit={handleSubmit} noValidate className="login-form">
                
                {/* Institute Dropdown */}
                <div className="form-group mb-3 position-relative">
                  <label htmlFor="institute" className="form-label">Institute Name</label>
                  <div className="input-wrapper">
                    <span className="input-icon">{"\ud83c\udfeb"}</span>
                    <input
                      type="text"
                      id="institute"
                      name="institute"
                      placeholder="Search and select your institute"
                      value={instituteSearch}
                      onChange={(e) => {
                        handleInstituteSearch(e.target.value);
                        setFormData(prev => ({ ...prev, institute: '' }));
                      }}
                      onFocus={() => {
                        setFilteredInstitutes(
                          institutes.filter(inst =>
                            inst.name.toLowerCase().includes(instituteSearch.toLowerCase())
                          )
                        );
                      }}
                      className={`form-control ${touched.institute && errors.institute ? 'is-invalid' : ''}`}
                      required
                    />
                  </div>
                  
                  {/* Institute Dropdown */}
                  {filteredInstitutes.length > 0 && instituteSearch && (
                    <div className="institute-dropdown position-absolute w-100 bg-white border rounded shadow-sm" style={{ zIndex: 1000, top: '100%' }}>
                      {filteredInstitutes.map((inst, idx) => (
                        <div
                          key={idx}
                          className="dropdown-item p-2 cursor-pointer hover:bg-light"
                          onClick={() => handleInstituteSelect(inst.name)}
                          style={{ cursor: 'pointer' }}
                        >
                          <i className="fas fa-school me-2"></i>
                          {inst.name}
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {touched.institute && errors.institute && (
                    <div className="invalid-feedback d-block">
                      {errors.institute}
                    </div>
                  )}
                </div>

                {/* Email Field */}
                <div className="form-group mb-3">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <div className="input-wrapper">
                    <span className="input-icon">{"\ud83d\udce7"}</span>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Enter your email"
                      className={`form-control ${touched.email && errors.email ? 'is-invalid' : ''}`}
                      required
                    />
                  </div>
                  {touched.email && errors.email && (
                    <div className="invalid-feedback d-block">
                      {errors.email}
                    </div>
                  )}
                </div>

                {/* Full Name Field */}
                <div className="form-group mb-3">
                  <label htmlFor="fullName" className="form-label">Full Name</label>
                  <div className="input-wrapper">
                    <span className="input-icon">{"\ud83d\udc64"}</span>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Enter your full name"
                      className={`form-control ${touched.fullName && errors.fullName ? 'is-invalid' : ''}`}
                      required
                    />
                  </div>
                  {touched.fullName && errors.fullName && (
                    <div className="invalid-feedback d-block">
                      {errors.fullName}
                    </div>
                  )}
                </div>

                {/* Phone Field */}
                <div className="form-group mb-3">
                  <label htmlFor="phone" className="form-label">Phone Number</label>
                  <div className="input-wrapper">
                    <span className="input-icon">{"\ud83d\udcf1"}</span>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="10-digit phone number"
                      className={`form-control ${touched.phone && errors.phone ? 'is-invalid' : ''}`}
                      maxLength={10}
                      required
                    />
                  </div>
                  {touched.phone && errors.phone && (
                    <div className="invalid-feedback d-block">
                      {errors.phone}
                    </div>
                  )}
                </div>

                {/* Password Field */}
                <div className="form-group mb-3">
                  <label htmlFor="password" className="form-label">Password</label>
                  <div className="input-wrapper">
                    <span className="input-icon">{"\ud83d\udd12"}</span>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Enter your password"
                      className={`form-control ${touched.password && errors.password ? 'is-invalid' : ''}`}
                      required
                    />
                  </div>
                  {touched.password && errors.password && (
                    <div className="invalid-feedback d-block">
                      {errors.password}
                    </div>
                  )}
                </div>

                {/* Confirm Password Field */}
                <div className="form-group mb-3">
                  <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                  <div className="input-wrapper">
                    <span className="input-icon">{"\ud83d\udd12"}</span>
                    <input
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Confirm your password"
                      className={`form-control ${touched.confirmPassword && errors.confirmPassword ? 'is-invalid' : ''}`}
                      required
                    />
                  </div>
                  {touched.confirmPassword && errors.confirmPassword && (
                    <div className="invalid-feedback d-block">
                      {errors.confirmPassword}
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading || !isFormValid()}
                  className={`btn-login-modern w-100 ${isLoading ? 'loading' : ''}`}
                >
                  {isLoading ? (
                    <>
                      <span className="spinner"></span>
                      Creating Account...
                    </>
                  ) : (
                    <>
                      Create Account
                      <span className="btn-arrow">{"\u2192"}</span>
                    </>
                  )}
                </button>

                {/* Login Link */}
                <div className="register-link text-center mt-4">
                  <span className="register-text">
                    Already have an account?{' '}
                    <a href="/login" className="register-anchor">
                      Sign In
                    </a>
                  </span>
                </div>
              </form>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
