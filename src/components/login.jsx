import React, { useReducer, useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

// Reducer for form-related state
const formReducer = (state, action) => {
  switch (action.type) {
    case 'SET_FIELD':
      return {
        ...state,
        formData: {
          ...state.formData,
          [action.field]: action.value
        }
      };
    case 'SET_ERRORS':
      return {
        ...state,
        errors: action.errors
      };
    case 'SET_TOUCHED':
      return {
        ...state,
        touched: {
          ...state.touched,
          [action.field]: action.value
        }
      };
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.isLoading
      };
    case 'SET_SUCCESS':
      return {
        ...state,
        showSuccess: action.showSuccess,
        successMessage: action.successMessage
      };
    case 'INITIALIZE_FROM_LOCATION':
      return {
        ...state,
        showSuccess: true,
        successMessage: action.message,
        formData: {
          ...state.formData,
          email: action.email || state.formData.email
        }
      };
    default:
      return state;
  }
};

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);

  const handleGoBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  const [formState, dispatch] = useReducer(formReducer, {
    formData: {
      email: '',
      password: ''
    },
    errors: {},
    touched: {},
    isLoading: false,
    showSuccess: false,
    successMessage: ''
  });

  // Email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Check for success message from registration
  useEffect(() => {
    if (location.state?.message) {
      const message = location.state.message;
      const email = location.state.email;
      
      // Clear the state first
      navigate(location.pathname, { replace: true });
      
      // Single dispatch to prevent cascading renders
      dispatch({
        type: 'INITIALIZE_FROM_LOCATION',
        message,
        email
      });
    }
  }, [location, navigate]);

  // Validate individual field
  const validateField = (name, value) => {
    const newErrors = { ...formState.errors };

    switch (name) {
      case 'email':
        if (!value) {
          newErrors.email = 'Email is required';
        } else if (!emailRegex.test(value)) {
          newErrors.email = 'Please enter a valid email address';
        } else {
          delete newErrors.email;
        }
        break;

      case 'password':
        if (!value) {
          newErrors.password = 'Password is required';
        } else {
          delete newErrors.password;
        }
        break;

      default:
        break;
    }

    dispatch({ type: 'SET_ERRORS', errors: newErrors });
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    dispatch({
      type: 'SET_FIELD',
      field: name,
      value
    });

    // Real-time validation
    if (formState.touched[name]) {
      validateField(name, value);
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    dispatch({
      type: 'SET_TOUCHED',
      field: name,
      value: true
    });
    validateField(name, formState.formData[name]);
  };

  const isFormValid = () => {
    return (
      formState.formData.email &&
      formState.formData.password &&
      Object.keys(formState.errors).length === 0
    );
  };

  // Check user credentials in localStorage
  const authenticateUser = (email, password) => {
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    return user;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Mark all fields as touched
    dispatch({ type: 'SET_TOUCHED', field: 'email', value: true });
    dispatch({ type: 'SET_TOUCHED', field: 'password', value: true });

    // Validate all fields
    Object.keys(formState.formData).forEach(field => {
      validateField(field, formState.formData[field]);
    });

    if (isFormValid() && Object.keys(formState.errors).length === 0) {
      dispatch({ type: 'SET_LOADING', isLoading: true });
      dispatch({ type: 'SET_ERRORS', errors: {} });

      try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Check credentials in localStorage
        const user = authenticateUser(formState.formData.email, formState.formData.password);
        
        if (user) {
          // Update user login status
          const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
          const updatedUsers = users.map(u => 
            u.id === user.id ? { ...u, isLoggedIn: true, lastLogin: new Date().toISOString() } : u
          );
          localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers));
          
          // Store current user session
          localStorage.setItem('currentUser', JSON.stringify(user));
          
          // Login successful
          dispatch({
            type: 'SET_SUCCESS',
            showSuccess: true,
            successMessage: 'Login successful! Redirecting to dashboard...'
          });

          // Redirect to home page after 1 second 
          setTimeout(() => {
            navigate('/');
          }, 1000);
        } else {
          // Login failed
          dispatch({ type: 'SET_LOADING', isLoading: false });
          dispatch({
            type: 'SET_ERRORS',
            errors: {
              general: 'Invalid email or password. Please try again.'
            }
          });
        }
      } catch (error) {
        console.error('Login error:', error);
        dispatch({ type: 'SET_LOADING', isLoading: false });
        dispatch({
          type: 'SET_ERRORS',
          errors: {
            general: `Login failed: ${error.message || 'Please try again.'}`
          }
        });
      }
    }
  };

  return (
    <div className="login-page-modern main-content-wrapper">
      {/* Background Pattern */}
      <div className="login-background">
        <div className="bg-pattern"></div>
      </div>

      {/* Main Container */}
      <div className="container">
        <div className="row justify-content-center align-items-center min-vh-100">
          <div className="col-12 col-md-8 col-lg-6 col-xl-5">
            
            {/* Login Card */}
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
                <h2 className="login-title">Welcome Back</h2>
                <p className="login-subtitle">Sign in to access your institute dashboard</p>
              </div>

              {/* Alerts */}
              {formState.showSuccess && (
                <div className="alert alert-success alert-dismissible fade show mb-4">
                  <span className="alert-icon">{"\u2713"}</span>
                  {formState.successMessage}
                </div>
              )}

              {formState.errors.general && (
                <div className="alert alert-danger alert-dismissible fade show mb-4">
                  <span className="alert-icon">{"\u26a0"}</span>
                  {formState.errors.general}
                </div>
              )}

              {/* Login Form */}
              <form onSubmit={handleSubmit} noValidate className="login-form">
                
                {/* Email Field */}
                <div className="form-group mb-3">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <div className="input-wrapper">
                    <span className="input-icon">{"\ud83d\udce7"}</span>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formState.formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Enter your email"
                      className={`form-control ${formState.touched.email && formState.errors.email ? 'is-invalid' : ''}`}
                      required
                    />
                  </div>
                  {formState.touched.email && formState.errors.email && (
                    <div className="invalid-feedback d-block">
                      {formState.errors.email}
                    </div>
                  )}
                </div>

                {/* Password Field */}
                <div className="form-group mb-3">
                  <label htmlFor="password" className="form-label">Password</label>
                  <div className="input-wrapper">
                    <span className="input-icon">{"\ud83d\udd12"}</span>
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      name="password"
                      value={formState.formData.password}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Enter your password"
                      className={`form-control ${formState.touched.password && formState.errors.password ? 'is-invalid' : ''}`}
                      required
                    />
                    <button
                      type="button"
                      className="password-toggle-btn"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? (
                        <span className="password-toggle-icon">{"\ud83d\udc41\ufe0f"}</span>
                      ) : (
                        <span className="password-toggle-icon">{"\ud83d\udc41\ufe0f\u200d\ud83d\udde8\ufe0f"}</span>
                      )}
                    </button>
                  </div>
                  {formState.touched.password && formState.errors.password && (
                    <div className="invalid-feedback d-block">
                      {formState.errors.password}
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={formState.isLoading || !isFormValid()}
                  className={`btn-login-modern w-100 ${formState.isLoading ? 'loading' : ''}`}
                >
                  {formState.isLoading ? (
                    <>
                      <span className="spinner"></span>
                      Signing In...
                    </>
                  ) : (
                    <>
                      Sign In
                      <span className="btn-arrow">{"\u2192"}</span>
                    </>
                  )}
                </button>

                {/* Forgot Password Link */}
                <div className="text-center mt-3">
                  <a href="/forgot-password" className="forgot-password-link">
                    Forgot Password?
                  </a>
                </div>

                {/* Register Link */}
                <div className="register-link text-center mt-4">
                  <span className="register-text">
                    Don't have an account?{' '}
                    <a href="/register" className="register-anchor">
                      Register Now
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

export default Login;