import { useState } from 'react'
import Navbar from './Navbar'

const GuidanceAfter10th = () => {

  const [selectedStream, setSelectedStream] = useState('All')
  const [selectedInterest, setSelectedInterest] = useState('All')
  const [couponCode, setCouponCode] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState(null)
  const [couponError, setCouponError] = useState('')
  const [showCouponInput, setShowCouponInput] = useState(false)

  // Coupon codes and their discounts
  const coupons = {
    'SAVE10': { discount: 10, description: '10% off on course fees' },
    'SAVE20': { discount: 20, description: '20% off on course fees' },
    'STUDENT25': { discount: 25, description: '25% student discount' },
    'EARLY30': { discount: 30, description: '30% early bird discount' },
    'SOTDA50': { discount: 50, description: '50% special discount' }
  }

  // Validate and apply coupon
  const applyCoupon = () => {
    const upperCoupon = couponCode.toUpperCase().trim()
    
    if (!upperCoupon) {
      setCouponError('Please enter a coupon code')
      return
    }

    if (coupons[upperCoupon]) {
      setAppliedCoupon({
        code: upperCoupon,
        ...coupons[upperCoupon]
      })
      setCouponError('')
      setShowCouponInput(false)
    } else {
      setCouponError('Invalid coupon code')
      setAppliedCoupon(null)
    }
  }

  // Remove coupon
  const removeCoupon = () => {
    setAppliedCoupon(null)
    setCouponCode('')
    setCouponError('')
  }

  // Calculate discounted fees
  const getDiscountedFees = (originalFees) => {
    if (!appliedCoupon) return originalFees
    
    // Extract numeric value from fees range (take the higher end for discount calculation)
    const feesMatch = originalFees.match(/₹([\d,]+)\s*-\s*₹([\d,]+)/)
    if (feesMatch) {
      const maxFee = parseInt(feesMatch[2].replace(/,/g, ''))
      const discountedFee = Math.round(maxFee * (1 - appliedCoupon.discount / 100))
      const minFee = Math.round(parseInt(feesMatch[1].replace(/,/g, '')) * (1 - appliedCoupon.discount / 100))
      return `₹${minFee.toLocaleString()} - ₹${discountedFee.toLocaleString()}`
    }
    
    return originalFees
  }

  const courses = [
    {
      name: '11th Science (PCM)',
      stream: 'Science',
      description: 'Physics, Chemistry, Mathematics stream for engineering and science careers.',
      duration: '2 years',
      fees: '₹50,000 - ₹1,50,000',
      opportunities: ['Engineering', 'Medical', 'Research'],
      icon: '🧪'
    },
    {
      name: '11th Commerce',
      stream: 'Commerce',
      description: 'Business studies, accounting, and economics for commerce careers.',
      duration: '2 years',
      fees: '₹40,000 - ₹1,20,000',
      opportunities: ['Business', 'Finance', 'CA'],
      icon: '💼'
    },
    {
      name: '11th Arts',
      stream: 'Arts',
      description: 'Humanities and social sciences stream.',
      duration: '2 years',
      fees: '₹30,000 - ₹1,00,000',
      opportunities: ['Teaching', 'Journalism', 'Law'],
      icon: '🎨'
    },
    {
      name: 'Diploma in Engineering',
      stream: 'Diploma',
      description: 'Technical diploma courses for practical skills.',
      duration: '3 years',
      fees: '₹20,000 - ₹80,000',
      opportunities: ['Technician', 'Engineering'],
      icon: '⚙️'
    },
    {
      name: 'ITI Courses',
      stream: 'ITI',
      description: 'Industrial training courses.',
      duration: '1-2 years',
      fees: '₹10,000 - ₹50,000',
      opportunities: ['Electrician', 'Mechanic'],
      icon: '🔧'
    },
    {
      name: 'Vocational Courses',
      stream: 'Vocational',
      description: 'Skill-based short term courses.',
      duration: '6 months - 2 years',
      fees: '₹15,000 - ₹60,000',
      opportunities: ['Retail', 'IT Support'],
      icon: '📋'
    }
  ]

  // ✅ Improved Filter Logic
  const filteredCourses = courses.filter(course => {
    const streamMatch =
      selectedStream === 'All' || course.stream === selectedStream

    const interestMatch =
      selectedInterest === 'All' ||
      course.opportunities.some(opp =>
        opp.toLowerCase().includes(selectedInterest.toLowerCase())
      )

    return streamMatch && interestMatch
  })

  return (
    <div className="main-content-wrapper" style={{ marginTop: '120px' }}>
      {/* Header */}
      <div className="container mt-4 text-center">
        <h1>Career Options 🎯</h1>
        <p className="text-muted">
          Choose the best path for your future after 10th
        </p>

        {/* Filters */}
        <div className="row justify-content-center my-4">
          <div className="col-md-3">
            <select
              className="form-select"
              value={selectedStream}
              onChange={(e) => setSelectedStream(e.target.value)}
            >
              <option value="All"> Select Career Option</option>
              <option value="Science">10th</option>
              <option value="Commerce">12th </option>
              <option value="Arts">Graducation</option>
              <option value="Diploma">Diploma</option>
              <option value="ITI">ITI</option>
            </select>
          </div>

          <div className="col-md-3">
            <select
              className="form-select"
              value={selectedInterest}
              onChange={(e) => setSelectedInterest(e.target.value)}
            >
              <option value="All">Select Cource</option>
              <option value="Engineering">Engineering</option>
              <option value="Medical">Medical</option>
              <option value="Business">Business</option>
              <option value="Teaching">Teaching</option>
            </select>
          </div>
        </div>
      </div>

      {/* Courses */}
      <div className="container">
        <div className="row">
          {filteredCourses.map((course, index) => (
            <div key={index} className="col-md-4 mb-4">
              <div className="card shadow-sm h-100 text-center p-3">

                <div style={{ fontSize: '30px' }}>{course.icon}</div>

                <h5 className="mt-2">{course.name}</h5>
                <p>{course.description}</p>

                <p><strong>Duration:</strong> {course.duration}</p>
                
                {/* Fees with coupon discount */}
                <div className="fees-section">
                  <p><strong>Fees:</strong> 
                    <span className={appliedCoupon ? 'text-decoration-line-through text-muted' : ''}>
                      {course.fees}
                    </span>
                    {appliedCoupon && (
                      <div className="discounted-fees text-success fw-bold">
                        {getDiscountedFees(course.fees)}
                        <small className="d-block text-muted">({appliedCoupon.discount}% off applied)</small>
                      </div>
                    )}
                  </p>
                </div>

                <div>
                  <strong>Career:</strong>
                  <ul className="list-unstyled">
                    {course.opportunities.map((opp, i) => (
                      <li key={i}>• {opp}</li>
                    ))}
                  </ul>
                </div>

                {/* Coupon Section */}
                <div className="coupon-section mt-3">
                  {!appliedCoupon ? (
                    <div>
                      {!showCouponInput ? (
                        <button 
                          className="btn btn-outline-primary btn-sm mb-2"
                          onClick={() => setShowCouponInput(true)}
                        >
                          🎫 Have a coupon?
                        </button>
                      ) : (
                        <div className="coupon-input-group">
                          <div className="input-group input-group-sm">
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Enter coupon code"
                              value={couponCode}
                              onChange={(e) => setCouponCode(e.target.value)}
                              onKeyPress={(e) => e.key === 'Enter' && applyCoupon()}
                            />
                            <button 
                              className="btn btn-primary" 
                              onClick={applyCoupon}
                            >
                              Apply
                            </button>
                            <button 
                              className="btn btn-outline-secondary" 
                              onClick={() => {
                                setShowCouponInput(false)
                                setCouponCode('')
                                setCouponError('')
                              }}
                            >
                              Cancel
                            </button>
                          </div>
                          {couponError && (
                            <div className="text-danger small mt-1">{couponError}</div>
                          )}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="applied-coupon bg-success text-white p-2 rounded">
                      <div className="d-flex justify-content-between align-items-center">
                        <span>
                          🎉 {appliedCoupon.code} applied ({appliedCoupon.discount}% off)
                        </span>
                        <button 
                          className="btn btn-sm btn-outline-light" 
                          onClick={removeCoupon}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <button className="btn btn-primary mt-auto">
                  View Details
                </button>

              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="container text-center my-5">
        <div className="p-4 bg-light rounded">
          <h4>Still Confused? 🤔</h4>
          <p>Ask your question and get guidance</p>
          <button className="btn btn-success">Ask Question</button>
        </div>
      </div>

    </div>
  )
}

export default GuidanceAfter10th