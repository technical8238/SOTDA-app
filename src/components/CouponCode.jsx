import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const CouponCode = () => {
  const [couponCode, setCouponCode] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const { institute } = location.state || {}

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    
    // Validation: trim and check if empty
    const trimmedCode = couponCode.trim().toUpperCase()
    if (!trimmedCode) {
      setError('Please enter a coupon code')
      return
    }
    
    setLoading(true)
    
    // Search in localStorage 'students' key (case insensitive)
    const students = JSON.parse(localStorage.getItem('students') || '[]')
    const student = students.find(s => s.couponCode.toUpperCase() === trimmedCode)
    
    console.log('Searching for coupon code:', trimmedCode)
    console.log('Found student:', student)
    
    if (student) {
      // Redirect to student dashboard with student data
      navigate('/student/dashboard', { state: { student } })
    } else {
      setError('Invalid Coupon Code')
    }
    
    setLoading(false)
  }

  if (!institute) {
    return <div className="container mt-5"><p>Please select an institute first.</p></div>
  }


  return (
    <div className="main-content-wrapper">
      <div className="container mt-5">
        <h2 className="text-center mb-4">Enter Coupon Code</h2>
        <p className="text-center">Selected Institute: <strong>{institute.name}</strong></p>
        <div className="row justify-content-center">
          <div className="col-md-6">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="couponCode" className="form-label">Coupon Code</label>
                <input
                  type="text"
                  className={`form-control ${error ? 'is-invalid' : ''}`}
                  id="couponCode"
                  placeholder="e.g., STU1234"
                  value={couponCode}
                  onChange={(e) => {
                    setCouponCode(e.target.value)
                    setError('')
                  }}
                  disabled={loading}
                  required
                />
                <div className="form-text">
                  Enter your unique coupon code provided during registration
                </div>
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
                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                    Searching...
                  </>
                ) : (
                  'Search'
                )}
              </button>
            </form>

          </div>
        </div>
      </div>
    </div>
  )
}

export default CouponCode
