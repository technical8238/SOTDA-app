import { useState } from 'react'
import Navbar from './Navbar'

const GuidanceAfter12th = () => {
  const [selectedStream, setSelectedStream] = useState('All')
  const [selectedInterest, setSelectedInterest] = useState('All')

  const courses = [
    {
      name: 'BTech Computer Science',
      description: 'Engineering degree in computer science and technology.',
      duration: '4 years',
      fees: '₹2,00,000 - ₹8,00,000',
      opportunities: ['Software Engineer', 'Data Scientist', 'IT Manager'],
      icon: '💻'
    },
    {
      name: 'MBBS',
      description: 'Bachelor of Medicine and Bachelor of Surgery.',
      duration: '5.5 years',
      fees: '₹10,00,000 - ₹50,00,000',
      opportunities: ['Doctor', 'Surgeon', 'Medical Specialist'],
      icon: '⚕️'
    },
    {
      name: 'BCA',
      description: 'Bachelor of Computer Applications.',
      duration: '3 years',
      fees: '₹1,00,000 - ₹4,00,000',
      opportunities: ['Software Developer', 'System Analyst', 'IT Consultant'],
      icon: '🖥️'
    },
    {
      name: 'BCom',
      description: 'Bachelor of Commerce for business and finance careers.',
      duration: '3 years',
      fees: '₹50,000 - ₹2,00,000',
      opportunities: ['Accountant', 'Financial Analyst', 'Business Manager'],
      icon: '📊'
    },
    {
      name: 'BA Psychology',
      description: 'Study of human behavior and mental processes.',
      duration: '3 years',
      fees: '₹30,000 - ₹1,50,000',
      opportunities: ['Counselor', 'HR Specialist', 'Researcher'],
      icon: '🧠'
    },
    {
      name: 'BSc Nursing',
      description: 'Nursing degree for healthcare careers.',
      duration: '4 years',
      fees: '₹1,00,000 - ₹3,00,000',
      opportunities: ['Nurse', 'Healthcare Administrator', 'Clinical Specialist'],
      icon: '🏥'
    },
    {
      name: 'BBA',
      description: 'Bachelor of Business Administration.',
      duration: '3 years',
      fees: '₹1,00,000 - ₹5,00,000',
      opportunities: ['Business Analyst', 'Marketing Manager', 'Entrepreneur'],
      icon: '📈'
    },
    {
      name: 'LLB',
      description: 'Bachelor of Laws for legal careers.',
      duration: '3-5 years',
      fees: '₹50,000 - ₹3,00,000',
      opportunities: ['Lawyer', 'Legal Advisor', 'Judge'],
      icon: '⚖️'
    },
    {
      name: 'BDes',
      description: 'Bachelor of Design for creative careers.',
      duration: '4 years',
      fees: '₹2,00,000 - ₹8,00,000',
      opportunities: ['Designer', 'UX/UI Designer', 'Creative Director'],
      icon: '🎨'
    }
  ]

  const filteredCourses = courses.filter(course => {
    const streamMatch = selectedStream === 'All' || 
      (selectedStream === 'Science' && ['BTech', 'MBBS', 'BSc'].some(s => course.name.includes(s))) ||
      (selectedStream === 'Commerce' && ['BCom', 'BBA'].some(s => course.name.includes(s))) ||
      (selectedStream === 'Arts' && ['BA', 'BDes', 'LLB'].some(s => course.name.includes(s)))
    const interestMatch = selectedInterest === 'All' || course.opportunities.some(opp => opp.toLowerCase().includes(selectedInterest.toLowerCase()))
    return streamMatch && interestMatch
  })

  return (
    <div className="guidance-page main-content-wrapper">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1 className="page-title">Career Options After 12th</h1>
          <p className="page-description">
            Explore the best courses, colleges, and career paths available after completing 12th.
          </p>

          {/* Filters */}
          <div className="filters">
            <div className="filter-group">
              <label>Stream:</label>
              <select value={selectedStream} onChange={(e) => setSelectedStream(e.target.value)}>
                <option value="All">All Streams</option>
                <option value="Science">Science</option>
                <option value="Commerce">Commerce</option>
                <option value="Arts">Arts</option>
              </select>
            </div>
            <div className="filter-group">
              <label>Interest:</label>
              <select value={selectedInterest} onChange={(e) => setSelectedInterest(e.target.value)}>
                <option value="All">All Interests</option>
                <option value="IT">IT</option>
                <option value="Medical">Medical</option>
                <option value="Business">Business</option>
                <option value="Design">Design</option>
                <option value="Law">Law</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="courses-section">
        <div className="container">
          <h2 className="section-title">Available Courses</h2>
          <div className="courses-grid">
            {filteredCourses.map((course, index) => (
              <div key={index} className="course-card">
                <div className="course-icon">{course.icon}</div>
                <h3 className="course-name">{course.name}</h3>
                <p className="course-description">{course.description}</p>
                <div className="course-details">
                  <span className="detail-item">Duration: {course.duration}</span>
                  <span className="detail-item">Fees: {course.fees}</span>
                </div>
                <div className="course-opportunities">
                  <strong>Career Opportunities:</strong>
                  <ul>
                    {course.opportunities.map((opp, i) => (
                      <li key={i}>{opp}</li>
                    ))}
                  </ul>
                </div>
                <button className="view-details-btn">View Details</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlight Section */}
      <section className="highlight-section">
        <div className="container">
          <h2 className="section-title">Top Recommended Courses</h2>
          <div className="highlight-grid">
            <div className="highlight-card featured">
              <div className="course-icon">💻</div>
              <h3>BTech Computer Science</h3>
              <p>High demand in tech industry with excellent salary prospects.</p>
              <div className="highlight-details">
                <span>Avg Salary: ₹6-12 LPA</span>
                <span>Growth: 25% annually</span>
              </div>
            </div>
            <div className="highlight-card">
              <div className="course-icon">⚕️</div>
              <h3>MBBS</h3>
              <p>Noble profession with job security and social impact.</p>
              <div className="highlight-details">
                <span>Avg Salary: ₹8-15 LPA</span>
                <span>Growth: Stable</span>
              </div>
            </div>
            <div className="highlight-card">
              <div className="course-icon">📊</div>
              <h3>BBA</h3>
              <p>Foundation for business leadership and entrepreneurship.</p>
              <div className="highlight-details">
                <span>Avg Salary: ₹4-8 LPA</span>
                <span>Growth: 15% annually</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="additional-info">
        <div className="container">
          <h2 className="section-title">Popular Career Fields</h2>
          <div className="info-cards">
            <div className="info-card">
              <div className="info-icon">💻</div>
              <h3>IT Careers</h3>
              <p>Software development, data science, cybersecurity.</p>
            </div>
            <div className="info-card">
              <div className="info-icon">🏥</div>
              <h3>Medical Careers</h3>
              <p>Doctor, nurse, pharmacist, medical researcher.</p>
            </div>
            <div className="info-card">
              <div className="info-icon">💼</div>
              <h3>Business Careers</h3>
              <p>Management, finance, marketing, entrepreneurship.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Still Confused?</h2>
          <p>Get personalized guidance from our experts.</p>
          <button className="cta-btn">Ask Your Question</button>
        </div>
      </section>
    </div>
  )
}

export default GuidanceAfter12th