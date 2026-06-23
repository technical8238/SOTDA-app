import { useState } from 'react'
import Navbar from './Navbar'

const GuidanceAfterGraduation = () => {
  const [selectedField, setSelectedField] = useState('All')
  const [selectedFees, setSelectedFees] = useState('All')

  const courses = [
    {
      name: 'MBA',
      description: 'Master of Business Administration for leadership roles.',
      duration: '2 years',
      fees: '₹5,00,000 - ₹20,00,000',
      opportunities: ['CEO', 'Manager', 'Consultant'],
      icon: '📈'
    },
    {
      name: 'MCA',
      description: 'Master of Computer Applications for IT careers.',
      duration: '3 years',
      fees: '₹1,00,000 - ₹5,00,000',
      opportunities: ['Software Architect', 'Project Manager', 'IT Director'],
      icon: '🖥️'
    },
    {
      name: 'MTech',
      description: 'Master of Technology for advanced engineering.',
      duration: '2 years',
      fees: '₹1,00,000 - ₹8,00,000',
      opportunities: ['Senior Engineer', 'Researcher', 'Professor'],
      icon: '⚙️'
    },
    {
      name: 'LLM',
      description: 'Master of Laws for legal specialization.',
      duration: '1-2 years',
      fees: '₹50,000 - ₹5,00,000',
      opportunities: ['Senior Lawyer', 'Legal Consultant', 'Judge'],
      icon: '⚖️'
    },
    {
      name: 'MSc Psychology',
      description: 'Advanced study in psychology and mental health.',
      duration: '2 years',
      fees: '₹50,000 - ₹3,00,000',
      opportunities: ['Clinical Psychologist', 'Therapist', 'Researcher'],
      icon: '🧠'
    },
    {
      name: 'PGDM',
      description: 'Post Graduate Diploma in Management.',
      duration: '2 years',
      fees: '₹8,00,000 - ₹15,00,000',
      opportunities: ['Business Manager', 'Marketing Head', 'Operations Manager'],
      icon: '📊'
    },
    {
      name: 'MDes',
      description: 'Master of Design for creative leadership.',
      duration: '2 years',
      fees: '₹3,00,000 - ₹10,00,000',
      opportunities: ['Design Director', 'Creative Head', 'UX Strategist'],
      icon: '🎨'
    },
    {
      name: 'MS/MSc',
      description: 'Master of Science in various specializations.',
      duration: '2 years',
      fees: '₹1,00,000 - ₹6,00,000',
      opportunities: ['Research Scientist', 'Data Analyst', 'Professor'],
      icon: '🔬'
    },
    {
      name: 'MPhil/PhD',
      description: 'Research degrees for academic and research careers.',
      duration: '2-5 years',
      fees: '₹50,000 - ₹3,00,000',
      opportunities: ['Professor', 'Research Director', 'Consultant'],
      icon: '📚'
    }
  ]

  const filteredCourses = courses.filter(course => {
    const fieldMatch = selectedField === 'All' || course.opportunities.some(opp => opp.toLowerCase().includes(selectedField.toLowerCase()))
    const feesMatch = selectedFees === 'All' || 
      (selectedFees === 'Low' && parseInt(course.fees.split(' - ')[0].replace(/[^\d]/g, '')) < 200000) ||
      (selectedFees === 'Medium' && parseInt(course.fees.split(' - ')[0].replace(/[^\d]/g, '')) >= 200000 && parseInt(course.fees.split(' - ')[0].replace(/[^\d]/g, '')) < 500000) ||
      (selectedFees === 'High' && parseInt(course.fees.split(' - ')[0].replace(/[^\d]/g, '')) >= 500000)
    return fieldMatch && feesMatch
  })

  return (
    <div className="guidance-page main-content-wrapper">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1 className="page-title">Career Options After Graduation</h1>
          <p className="page-description">
            Advance your career with postgraduate courses and specializations.
          </p>

          {/* Filters */}
          <div className="filters">
            <div className="filter-group">
              <label>Field:</label>
              <select value={selectedField} onChange={(e) => setSelectedField(e.target.value)}>
                <option value="All">All Fields</option>
                <option value="Business">Business</option>
                <option value="IT">IT</option>
                <option value="Engineering">Engineering</option>
                <option value="Law">Law</option>
                <option value="Research">Research</option>
                <option value="Design">Design</option>
              </select>
            </div>
            <div className="filter-group">
              <label>Fees:</label>
              <select value={selectedFees} onChange={(e) => setSelectedFees(e.target.value)}>
                <option value="All">All Fees</option>
                <option value="Low">Low (&lt;₹2L)</option>
                <option value="Medium">Medium (₹2L-₹5L)</option>
                <option value="High">High (&gt;₹5L)</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="courses-section">
        <div className="container">
          <h2 className="section-title">Postgraduate Courses</h2>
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
          <h2 className="section-title">Top Recommended Programs</h2>
          <div className="highlight-grid">
            <div className="highlight-card featured">
              <div className="course-icon">📈</div>
              <h3>MBA</h3>
              <p>Gateway to corporate leadership and entrepreneurship.</p>
              <div className="highlight-details">
                <span>Avg Salary: ₹10-25 LPA</span>
                <span>Growth: 20% annually</span>
              </div>
            </div>
            <div className="highlight-card">
              <div className="course-icon">🖥️</div>
              <h3>MCA</h3>
              <p>Advanced IT skills for senior technical roles.</p>
              <div className="highlight-details">
                <span>Avg Salary: ₹8-15 LPA</span>
                <span>Growth: 18% annually</span>
              </div>
            </div>
            <div className="highlight-card">
              <div className="course-icon">⚙️</div>
              <h3>MTech</h3>
              <p>Specialization in engineering for R&D careers.</p>
              <div className="highlight-details">
                <span>Avg Salary: ₹7-14 LPA</span>
                <span>Growth: 15% annually</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="additional-info">
        <div className="container">
          <h2 className="section-title">Career Advancement Options</h2>
          <div className="info-cards">
            <div className="info-card">
              <div className="info-icon">💼</div>
              <h3>Corporate Careers</h3>
              <p>MBA, PGDM for management and leadership positions.</p>
            </div>
            <div className="info-card">
              <div className="info-icon">🔬</div>
              <h3>Research & Academia</h3>
              <p>MPhil, PhD for teaching and research careers.</p>
            </div>
            <div className="info-card">
              <div className="info-icon">🎨</div>
              <h3>Creative Fields</h3>
              <p>MDes, MFA for design and creative leadership.</p>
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

export default GuidanceAfterGraduation