import React, { useState } from 'react';
import PropTypes from 'prop-types';

const InputField = ({
  label,
  type = 'text',
  name,
  value,
  onChange,
  onBlur,
  error,
  placeholder,
  required = false,
  className = '',
  disabled = false,
  pattern,
  maxLength,
  children // For select options
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const isPasswordField = type === 'password';
  const inputType = isPasswordField && showPassword ? 'text' : type;

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className={`form-group mb-4 ${className}`}>
      {label && (
        <label className="form-label fw-600">
          {label}
          {required && <span className="text-danger ms-1">*</span>}
        </label>
      )}
      
      <div className="input-wrapper position-relative">
        {type === 'select' ? (
          <select
            name={name}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            disabled={disabled}
            className={`form-control form-control-lg ${error ? 'is-invalid' : ''}`}
            required={required}
          >
            {children}
          </select>
        ) : (
          <input
            type={inputType}
            name={name}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            placeholder={placeholder}
            disabled={disabled}
            maxLength={maxLength}
            pattern={pattern}
            className={`form-control form-control-lg ${error ? 'is-invalid' : ''}`}
            required={required}
          />
        )}

        {isPasswordField && (
          <button
            type="button"
            className="password-toggle-btn"
            onClick={togglePasswordVisibility}
            tabIndex="-1"
          >
            <i className={`fas fa-eye${showPassword ? '' : '-slash'}`}></i>
          </button>
        )}
      </div>

      {error && <div className="invalid-feedback d-block mt-2 small">{error}</div>}
    </div>
  );
};

InputField.propTypes = {
  label: PropTypes.string,
  type: PropTypes.string,
  name: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  onBlur: PropTypes.func,
  error: PropTypes.string,
  placeholder: PropTypes.string,
  required: PropTypes.bool,
  className: PropTypes.string,
  disabled: PropTypes.bool,
  pattern: PropTypes.string,
  maxLength: PropTypes.number,
  children: PropTypes.node
};

export default InputField;
