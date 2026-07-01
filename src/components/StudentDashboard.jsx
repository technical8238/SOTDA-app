import { useState, useEffect } from 'react';
import './StudentDashboard.css';

// Sample student data database
const STUDENT_DATABASE = {
  'STU2024-001': {
    id: 'STU2024-001',
    fullName: 'Rahul Sharma',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul',
    dob: '2008-05-15',
    gender: 'Male',
    contact: '+91 98765 43210',
    email: 'rahul.sharma@email.com',
    location: 'Mumbai, Maharashtra',
    class: 'Class 10',
    school: "St. Xavier's High School",
    board: 'CBSE',
    percentage: '92.5%',
    subjects: ['Mathematics', 'Science', 'English', 'Social Studies', 'Hindi'],
    testDate: '2024-03-15',
    testId: 'PN-2024-001',
    riasec: {
      Realistic: 85,
      Investigative: 78,
      Artistic: 65,
      Social: 72,
      Enterprising: 58,
      Conventional: 70
    },
    aptitude: {
      quantitative: 88,
      logical: 82,
      verbal: 75,
      memory: 90,
      spatial: 70
    },
    personality: {
      conscientiousness: 85,
      practicalIntelligence: 78,
      adjustment: 80,
      independence: 75,
      openness: 70,
      extraversion: 65
    },
    skills: {
      technical: ['HTML', 'CSS', 'Python Basics', 'MS Office'],
      soft: ['Communication', 'Team Leadership', 'Time Management'],
      certifications: ['Python for Beginners - Coursera', 'Digital Literacy - NIELIT']
    },
    performance: {
      mathematics: 95,
      science: 88,
      english: 82,
      socialStudies: 78,
      overall: 85.75
    },
    topInterests: ['Technology', 'Science', 'Mathematics'],
    topAbilities: ['Problem Solving', 'Logical Thinking', 'Numerical Ability'],
    personalityTraits: ['Analytical', 'Detail-oriented', 'Independent'],
    careerClusters: ['STEM', 'Information Technology', 'Engineering'],
    recommendedStreams: ['Science (PCM)', 'Science (PCB)', 'Commerce with Math'],
    recommendedCareers: [
      { name: 'Software Engineer', match: 92 },
      { name: 'Data Scientist', match: 88 },
      { name: 'Mechanical Engineer', match: 85 },
      { name: 'Civil Engineer', match: 80 },
      { name: 'Research Scientist', match: 78 }
    ],
    recommendedCourses: [
      { name: 'B.Tech in Computer Science', college: 'IIT Bombay', duration: '4 Years' },
      { name: 'B.Sc in Data Science', college: 'DU', duration: '3 Years' },
      { name: 'B.Tech in Mechanical Engineering', college: 'NIT Trichy', duration: '4 Years' }
    ],
    collegeSuggestions: [
      { name: 'IIT Bombay', location: 'Mumbai', cutoff: '98.5%', type: 'Engineering' },
      { name: 'NIT Surathkal', location: 'Karnataka', cutoff: '97%', type: 'Engineering' },
      { name: 'BITS Pilani', location: 'Rajasthan', cutoff: '95%', type: 'Private' }
    ],
    skillImprovementTips: [
      'Learn Python programming through online courses',
      'Practice problem-solving on coding platforms',
      'Join math olympiad preparation classes',
      'Participate in science fairs and exhibitions'
    ],
    pathways: [
      { name: 'Engineering', match: 92, description: 'Best fit based on analytical abilities' },
      { name: 'Data Science', match: 88, description: 'Strong quantitative and logical skills' },
      { name: 'Research', match: 78, description: 'Good investigative aptitude' }
    ]
  },
  'STU2024-002': {
    id: 'STU2024-002',
    fullName: 'Priya Patel',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
    dob: '2008-08-22',
    gender: 'Female',
    contact: '+91 87654 32109',
    email: 'priya.patel@email.com',
    location: 'Delhi, NCR',
    class: 'Class 12',
    school: 'Modern Public School',
    board: 'CBSE',
    percentage: '94.2%',
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'English', 'Physical Education'],
    testDate: '2024-02-20',
    testId: 'PN-2024-002',
    riasec: {
      Realistic: 60,
      Investigative: 90,
      Artistic: 75,
      Social: 82,
      Enterprising: 65,
      Conventional: 55
    },
    aptitude: {
      quantitative: 80,
      logical: 85,
      verbal: 88,
      memory: 78,
      spatial: 72
    },
    personality: {
      conscientiousness: 88,
      practicalIntelligence: 75,
      adjustment: 82,
      independence: 70,
      openness: 85,
      extraversion: 78
    },
    skills: {
      technical: ['MS Excel', 'PowerPoint', 'Basic Python', 'Video Editing'],
      soft: ['Empathy', 'Public Speaking', 'Creative Thinking'],
      certifications: ['Young Scientist Program - IISc', 'Creative Writing - Udemy']
    },
    performance: {
      physics: 92,
      chemistry: 88,
      mathematics: 85,
      english: 90,
      overall: 88.75
    },
    topInterests: ['Healthcare', 'Research', 'Creative Arts'],
    topAbilities: ['Verbal Communication', 'Empathy', 'Creative Thinking'],
    personalityTraits: ['Compassionate', 'Creative', 'Sociable'],
    careerClusters: ['Healthcare', 'Life Sciences', 'Education'],
    recommendedStreams: ['Science (PCB)', 'Commerce', 'Arts'],
    recommendedCareers: [
      { name: 'Doctor', match: 90 },
      { name: 'Biotechnologist', match: 88 },
      { name: 'Psychologist', match: 85 },
      { name: 'Teacher/Educator', match: 82 },
      { name: 'Medical Researcher', match: 80 }
    ],
    recommendedCourses: [
      { name: 'MBBS', college: 'AIIMS Delhi', duration: '5.5 Years' },
      { name: 'B.Sc in Biotechnology', college: 'DU', duration: '3 Years' },
      { name: 'B.A. in Psychology', college: "St. Stephen's College", duration: '3 Years' }
    ],
    collegeSuggestions: [
      { name: 'AIIMS Delhi', location: 'New Delhi', cutoff: '99%', type: 'Medical' },
      { name: 'Lady Hardinge Medical College', location: 'New Delhi', cutoff: '97%', type: 'Medical' },
      { name: "St. Stephen's College", location: 'Delhi', cutoff: '95%', type: 'Liberal Arts' }
    ],
    skillImprovementTips: [
      'Shadow doctors at local hospitals',
      'Join biology olympiad preparation',
      'Practice creative writing regularly',
      'Volunteer at healthcare NGOs'
    ],
    pathways: [
      { name: 'Medical', match: 90, description: 'Strong interest in healthcare and helping others' },
      { name: 'Research', match: 85, description: 'High investigative aptitude' },
      { name: 'Education', match: 82, description: 'Strong social interests and communication skills' }
    ]
  },
  'STU2024-003': {
    id: 'STU2024-003',
    fullName: 'Aditya Verma',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aditya',
    dob: '2007-11-08',
    gender: 'Male',
    contact: '+91 76543 21098',
    email: 'aditya.verma@email.com',
    location: 'Bangalore, Karnataka',
    class: 'Class 12',
    school: 'National Public School',
    board: 'CBSE',
    percentage: '88.9%',
    subjects: ['Accountancy', 'Business Studies', 'Economics', 'English', 'Mathematics'],
    testDate: '2024-01-10',
    testId: 'PN-2024-003',
    riasec: {
      Realistic: 55,
      Investigative: 62,
      Artistic: 58,
      Social: 70,
      Enterprising: 92,
      Conventional: 88
    },
    aptitude: {
      quantitative: 85,
      logical: 78,
      verbal: 72,
      memory: 80,
      spatial: 65
    },
    personality: {
      conscientiousness: 82,
      practicalIntelligence: 88,
      adjustment: 75,
      independence: 78,
      openness: 65,
      extraversion: 85
    },
    skills: {
      technical: ['Tally', 'MS Excel', 'Financial Modeling', 'Stock Market Basics'],
      soft: ['Leadership', 'Negotiation', 'Strategic Thinking'],
      certifications: ['Financial Literacy - NSE', 'Business Basics - Upgrad']
    },
    performance: {
      accountancy: 90,
      businessStudies: 85,
      economics: 82,
      english: 78,
      overall: 83.75
    },
    topInterests: ['Business', 'Finance', 'Leadership'],
    topAbilities: ['Numerical Analysis', 'Leadership', 'Strategic Planning'],
    personalityTraits: ['Ambitious', 'Strategic', 'Goal-oriented'],
    careerClusters: ['Business', 'Finance', 'Management'],
    recommendedStreams: ['Commerce', 'Commerce with Math', 'Arts (Economics)'],
    recommendedCareers: [
      { name: 'Chartered Accountant', match: 95 },
      { name: 'Investment Banker', match: 90 },
      { name: 'Business Analyst', match: 88 },
      { name: 'Entrepreneur', match: 85 },
      { name: 'Marketing Manager', match: 82 }
    ],
    recommendedCourses: [
      { name: 'B.Com (Hons)', college: 'SRCC Delhi', duration: '3 Years' },
      { name: 'CA Foundation', college: 'ICAI', duration: '4-5 Years' },
      { name: 'BBA', college: 'IIM Indore', duration: '5 Years' }
    ],
    collegeSuggestions: [
      { name: 'SRCC', location: 'Delhi', cutoff: '98%', type: 'Commerce' },
      { name: 'Lady Shri Ram College', location: 'Delhi', cutoff: '96%', type: 'Commerce' },
      { name: 'Christ University', location: 'Bangalore', cutoff: '90%', type: 'Private' }
    ],
    skillImprovementTips: [
      'Start a small business simulation',
      'Learn financial modeling online',
      'Join debate and moot court clubs',
      'Read business newspapers daily'
    ],
    pathways: [
      { name: 'Finance', match: 95, description: 'Strong conventional and enterprising traits' },
      { name: 'Management', match: 90, description: 'Excellent leadership and business acumen' },
      { name: 'Entrepreneurship', match: 85, description: 'High risk-taking and strategic ability' }
    ]
  }
};

// Tab components
const OverviewTab = ({ student }) => (
  <div className="tab-content">
    <div className="info-grid">
      <div className="info-card">
        <h4>Basic Information</h4>
        <div className="info-item">
          <span className="label">Full Name</span>
          <span className="value">{student.fullName}</span>
        </div>
        <div className="info-item">
          <span className="label">Date of Birth</span>
          <span className="value">{new Date(student.dob).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
        </div>
        <div className="info-item">
          <span className="label">Gender</span>
          <span className="value">{student.gender}</span>
        </div>
        <div className="info-item">
          <span className="label">Contact</span>
          <span className="value">{student.contact}</span>
        </div>
        <div className="info-item">
          <span className="label">Email</span>
          <span className="value">{student.email}</span>
        </div>
        <div className="info-item">
          <span className="label">Location</span>
          <span className="value">{student.location}</span>
        </div>
      </div>
      <div className="info-card">
        <h4>Academic Details</h4>
        <div className="info-item">
          <span className="label">Class</span>
          <span className="value">{student.class}</span>
        </div>
        <div className="info-item">
          <span className="label">School/College</span>
          <span className="value">{student.school}</span>
        </div>
        <div className="info-item">
          <span className="label">Board</span>
          <span className="value">{student.board}</span>
        </div>
        <div className="info-item">
          <span className="label">Percentage</span>
          <span className="value">{student.percentage}</span>
        </div>
        <div className="info-item">
          <span className="label">Subjects</span>
          <span className="value">{student.subjects.join(', ')}</span>
        </div>
      </div>
    </div>
    <div className="summary-cards">
      <div className="summary-card">
        <h5>Top Career Clusters</h5>
        <div className="tags">
          {student.careerClusters.map((cluster, i) => (
            <span key={i} className="tag">{cluster}</span>
          ))}
        </div>
      </div>
      <div className="summary-card">
        <h5>Recommended Streams</h5>
        <div className="tags">
          {student.recommendedStreams.map((stream, i) => (
            <span key={i} className="tag">{stream}</span>
          ))}
        </div>
      </div>
      <div className="summary-card">
        <h5>Top Interests</h5>
        <div className="tags">
          {student.topInterests.map((interest, i) => (
            <span key={i} className="tag">{interest}</span>
          ))}
        </div>
      </div>
      <div className="summary-card">
        <h5>Top Abilities</h5>
        <div className="tags">
          {student.topAbilities.map((ability, i) => (
            <span key={i} className="tag">{ability}</span>
          ))}
        </div>
      </div>
      <div className="summary-card">
        <h5>Personality Traits</h5>
        <div className="tags">
          {student.personalityTraits.map((trait, i) => (
            <span key={i} className="tag">{trait}</span>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const InterestTab = ({ student }) => {
  const riasecColors = {
    Realistic: '#FF6B6B',
    Investigative: '#4ECDC4',
    Artistic: '#9B59B6',
    Social: '#3498DB',
    Enterprising: '#F39C12',
    Conventional: '#27AE60'
  };

  const riasecDescriptions = {
    Realistic: 'Prefers practical, hands-on activities. Enjoys working with tools, machines, or animals.',
    Investigative: 'Enjoys solving problems, researching, and analyzing data. Prefers scientific and mathematical tasks.',
    Artistic: 'Expresses themselves creatively. Enjoys art, music, writing, and innovative thinking.',
    Social: 'Enjoys helping and working with people. Prefers teaching, counseling, and cooperative environments.',
    Enterprising: 'Leadership-oriented, enjoys persuading and managing. Good at sales, marketing, and entrepreneurship.',
    Conventional: 'Prefers structured, organized work. Good at data analysis, accounting, and administrative tasks.'
  };

  const sortedRiasec = Object.entries(student.riasec).sort((a, b) => b[1] - a[1]);

  return (
    <div className="tab-content">
      <div className="riasec-chart">
        <h3>RIASEC Interest Model</h3>
        <p className="subtitle">Your interest profile based on Holland's Career Theory</p>
        <div className="riasec-bars">
          {sortedRiasec.map(([type, score], i) => (
            <div key={type} className="riasec-bar-item">
              <div className="bar-label">
                <span className="type-name">{type}</span>
                <span className="type-score">{score}%</span>
              </div>
              <div className="bar-container">
                <div 
                  className="bar-fill" 
                  style={{ 
                    width: `${score}%`, 
                    backgroundColor: riasecColors[type],
                    animationDelay: `${i * 0.1}s`
                  }}
                />
              </div>
              <p className="bar-description">{riasecDescriptions[type]}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="top-interests">
        <h4>Top 3 Interest Areas</h4>
        <div className="interest-cards">
          {sortedRiasec.slice(0, 3).map(([type, score], i) => (
            <div key={type} className="interest-card" style={{ borderColor: riasecColors[type] }}>
              <div className="interest-rank">#{i + 1}</div>
              <h5 style={{ color: riasecColors[type] }}>{type}</h5>
              <div className="interest-score">
                <div className="score-circle" style={{ borderColor: riasecColors[type] }}>
                  {score}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const AptitudeTab = ({ student }) => {
  const aptitudeLabels = {
    quantitative: 'Quantitative Ability',
    logical: 'Logical Reasoning',
    verbal: 'Verbal Ability',
    memory: 'Memory',
    spatial: 'Spatial Reasoning'
  };

  const getScoreColor = (score) => {
    if (score >= 85) return '#27AE60';
    if (score >= 70) return '#3498DB';
    if (score >= 55) return '#F39C12';
    return '#E74C3C';
  };

  const getScoreLabel = (score) => {
    if (score >= 85) return 'Excellent';
    if (score >= 70) return 'Good';
    if (score >= 55) return 'Average';
    return 'Needs Improvement';
  };

  return (
    <div className="tab-content">
      <div className="aptitude-grid">
        {Object.entries(student.aptitude).map(([key, score]) => (
          <div key={key} className="aptitude-card">
            <div className="aptitude-header">
              <h4>{aptitudeLabels[key]}</h4>
              <span className="score-label" style={{ color: getScoreColor(score) }}>
                {getScoreLabel(score)}
              </span>
            </div>
            <div className="progress-container">
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${score}%`, backgroundColor: getScoreColor(score) }}
                />
              </div>
              <span className="score-value">{score}%</span>
            </div>
          </div>
        ))}
      </div>
      <div className="aptitude-analysis">
        <h4>Strengths & Weaknesses Analysis</h4>
        <div className="analysis-grid">
          <div className="strengths">
            <h5>🟢 Strengths</h5>
            {Object.entries(student.aptitude)
              .filter(([_, score]) => score >= 75)
              .map(([key, score]) => (
                <div key={key} className="analysis-item">
                  <span>{aptitudeLabels[key]}</span>
                  <span className="score">{score}%</span>
                </div>
              ))}
          </div>
          <div className="weaknesses">
            <h5>🟡 Areas to Improve</h5>
            {Object.entries(student.aptitude)
              .filter(([_, score]) => score < 75)
              .map(([key, score]) => (
                <div key={key} className="analysis-item">
                  <span>{aptitudeLabels[key]}</span>
                  <span className="score">{score}%</span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const PersonalityTab = ({ student }) => {
  const traitDescriptions = {
    conscientiousness: 'You are organized, dependable, and prefer planned activities over spontaneous ones.',
    practicalIntelligence: 'You have strong problem-solving skills and can apply knowledge to real-world situations.',
    adjustment: 'You handle stress well and adapt to changing circumstances effectively.',
    independence: 'You prefer working autonomously and making decisions on your own.',
    openness: 'You are curious, creative, and open to new experiences and ideas.',
    extraversion: 'You are outgoing, energetic, and enjoy social interactions.'
  };

  return (
    <div className="tab-content">
      <div className="personality-grid">
        {Object.entries(student.personality).map(([trait, score]) => (
          <div key={trait} className="personality-card">
            <h4>{trait.replace(/([A-Z])/g, ' $1').trim()}</h4>
            <div className="trait-score">
              <div className="score-ring">
                <svg viewBox="0 0 36 36">
                  <path
                    className="ring-bg"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="ring-fill"
                    strokeDasharray={`${score}, 100`}
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <span className="score-text">{score}%</span>
              </div>
            </div>
            <p className="trait-description">{traitDescriptions[trait]}</p>
          </div>
        ))}
      </div>
      <div className="work-style">
        <h4>Work Style Summary</h4>
        <div className="work-style-content">
          <p>Based on your personality profile, you prefer:</p>
          <ul>
            <li>Working independently with minimal supervision</li>
            <li>Structured environments with clear goals</li>
            <li>Analytical and detail-oriented tasks</li>
            <li>Continuous learning and skill development</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

const SkillsTab = ({ student }) => (
  <div className="tab-content">
    <div className="skills-grid">
      <div className="skills-card">
        <h4>💻 Technical Skills</h4>
        <div className="skills-list">
          {student.skills.technical.map((skill, i) => (
            <div key={i} className="skill-item">
              <span className="skill-name">{skill}</span>
              <div className="skill-level">
                <div className="skill-dot filled" />
                <div className="skill-dot filled" />
                <div className="skill-dot filled" />
                <div className="skill-dot filled" />
                <div className="skill-dot" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="skills-card">
        <h4>🤝 Soft Skills</h4>
        <div className="skills-list">
          {student.skills.soft.map((skill, i) => (
            <div key={i} className="skill-item">
              <span className="skill-name">{skill}</span>
              <div className="skill-level">
                <div className="skill-dot filled" />
                <div className="skill-dot filled" />
                <div className="skill-dot filled" />
                <div className="skill-dot filled" />
                <div className="skill-dot" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    <div className="certifications">
      <h4>📜 Certifications</h4>
      <div className="cert-list">
        {student.skills.certifications.map((cert, i) => (
          <div key={i} className="cert-item">
            <span className="cert-icon">🏆</span>
            <span className="cert-name">{cert}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const PerformanceTab = ({ student }) => {
  const subjectColors = {
    mathematics: '#3498DB',
    science: '#27AE60',
    english: '#9B59B6',
    socialStudies: '#E74C3C',
    physics: '#1ABC9C',
    chemistry: '#F39C12',
    accountancy: '#34495E',
    businessStudies: '#16A085',
    economics: '#8E44AD'
  };

  return (
    <div className="tab-content">
      <div className="performance-chart">
        <h4>Subject-wise Performance</h4>
        <div className="subject-bars">
          {Object.entries(student.performance)
            .filter(([key]) => key !== 'overall')
            .map(([subject, score]) => (
              <div key={subject} className="subject-bar-item">
                <span className="subject-name">{subject.replace(/([A-Z])/g, ' $1').trim()}</span>
                <div className="subject-bar">
                  <div 
                    className="subject-fill" 
                    style={{ 
                      width: `${score}%`, 
                      backgroundColor: subjectColors[subject] || '#3498DB'
                    }}
                  />
                </div>
                <span className="subject-score">{score}%</span>
              </div>
            ))}
        </div>
      </div>
      <div className="performance-summary">
        <div className="overall-performance">
          <h4>Overall Academic Score</h4>
          <div className="overall-score">
            <span className="score-value">{student.performance.overall}%</span>
            <span className="score-label">Excellent Performance</span>
          </div>
        </div>
        <div className="strength-weakness">
          <div className="strengths">
            <h5>📈 Strong Subjects</h5>
            {Object.entries(student.performance)
              .filter(([_, score]) => score >= 85 && _ !== 'overall')
              .map(([subject, score]) => (
                <div key={subject} className="item">{subject.replace(/([A-Z])/g, ' $1').trim()}: {score}%</div>
              ))}
          </div>
          <div className="weaknesses">
            <h5>📉 Focus Areas</h5>
            {Object.entries(student.performance)
              .filter(([_, score]) => score < 85 && _ !== 'overall')
              .map(([subject, score]) => (
                <div key={subject} className="item">{subject.replace(/([A-Z])/g, ' $1').trim()}: {score}%</div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const DocumentsTab = () => (
  <div className="tab-content">
    <div className="documents-grid">
      <div className="document-card">
        <div className="doc-icon">📄</div>
        <h4>Marksheet</h4>
        <p>Upload your latest marksheet</p>
        <button className="upload-btn">Upload File</button>
      </div>
      <div className="document-card">
        <div className="doc-icon">🏅</div>
        <h4>Certificates</h4>
        <p>Upload achievement certificates</p>
        <button className="upload-btn">Upload File</button>
      </div>
      <div className="document-card">
        <div className="doc-icon">📝</div>
        <h4>Resume</h4>
        <p>Upload your updated resume</p>
        <button className="upload-btn">Upload File</button>
      </div>
    </div>
    <div className="uploaded-documents">
      <h4>Previously Uploaded</h4>
      <div className="doc-list">
        <div className="doc-item">
          <span className="doc-name">Class 10 Marksheet.pdf</span>
          <span className="doc-date">Uploaded: Jan 15, 2024</span>
        </div>
        <div className="doc-item">
          <span className="doc-name">Participation Certificate.pdf</span>
          <span className="doc-date">Uploaded: Feb 20, 2024</span>
        </div>
      </div>
    </div>
  </div>
);

const RecommendationsTab = ({ student }) => (
  <div className="tab-content">
    <div className="career-options">
      <h4>🎯 Suggested Career Options</h4>
      <div className="career-list">
        {student.recommendedCareers.map((career, i) => (
          <div key={i} className="career-item">
            <div className="career-rank">#{i + 1}</div>
            <div className="career-info">
              <h5>{career.name}</h5>
              <div className="match-bar">
                <div className="match-fill" style={{ width: `${career.match}%` }} />
              </div>
              <span className="match-percent">{career.match}% Match</span>
            </div>
          </div>
        ))}
      </div>
    </div>
    <div className="course-suggestions">
      <h4>📚 Recommended Courses</h4>
      <div className="course-list">
        {student.recommendedCourses.map((course, i) => (
          <div key={i} className="course-item">
            <div className="course-icon">🎓</div>
            <div className="course-info">
              <h5>{course.name}</h5>
              <p>{course.college} • {course.duration}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
    <div className="college-suggestions">
      <h4>🏛️ College Suggestions</h4>
      <div className="college-grid">
        {student.collegeSuggestions.map((college, i) => (
          <div key={i} className="college-card">
            <h5>{college.name}</h5>
            <p className="college-location">{college.location}</p>
            <div className="college-details">
              <span className="cutoff">Cutoff: {college.cutoff}</span>
              <span className="type">{college.type}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
    <div className="pathways">
      <h4>🛤️ Career Pathways</h4>
      <div className="pathway-list">
        {student.pathways.map((pathway, i) => (
          <div key={i} className="pathway-item">
            <div className="pathway-header">
              <h5>{pathway.name}</h5>
              <span className="pathway-match">{pathway.match}% Match</span>
            </div>
            <p className="pathway-desc">{pathway.description}</p>
          </div>
        ))}
      </div>
    </div>
    <div className="skill-tips">
      <h4>💡 Skill Improvement Tips</h4>
      <ul>
        {student.skillImprovementTips.map((tip, i) => (
          <li key={i}>{tip}</li>
        ))}
      </ul>
    </div>
  </div>
);

const FinalReportTab = ({ student }) => (
  <div className="tab-content">
    <div className="smart-report">
      <div className="report-header">
        <h3>📊 Comprehensive Career Analysis Report</h3>
        <p>Based on Interest + Aptitude + Personality Assessment</p>
      </div>
      <div className="report-summary">
        <div className="summary-section">
          <h4>Interest Profile Summary</h4>
          <p>Your highest interests lie in: <strong>{student.topInterests.join(', ')}</strong></p>
          <p>Primary RIASEC type: <strong>{Object.entries(student.riasec).sort((a, b) => b[1] - a[1])[0][0]}</strong></p>
        </div>
        <div className="summary-section">
          <h4>Aptitude Summary</h4>
          <p>Strongest ability: <strong>{Object.entries(student.aptitude).sort((a, b) => b[1] - a[1])[0][0].replace(/([A-Z])/g, ' $1').trim()}</strong></p>
          <p>Overall aptitude score: <strong>{Math.round(Object.values(student.aptitude).reduce((a, b) => a + b, 0) / 5)}%</strong></p>
        </div>
        <div className="summary-section">
          <h4>Personality Summary</h4>
          <p>Key traits: <strong>{student.personalityTraits.join(', ')}</strong></p>
          <p>Work style: <strong>Independent & Analytical</strong></p>
        </div>
      </div>
      <div className="final-recommendation">
        <h4>🎯 Final Career Recommendation</h4>
        <div className="recommendation-box">
          <h5>Top Recommended Career Path</h5>
          <p className="primary-career">{student.recommendedCareers[0].name}</p>
          <p className="confidence">Confidence Level: {student.recommendedCareers[0].match}%</p>
          <div className="alternative-paths">
            <h6>Alternative Paths:</h6>
            <ul>
              {student.recommendedCareers.slice(1, 3).map((career, i) => (
                <li key={i}>{career.name} ({career.match}% match)</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="report-actions">
        <button className="download-btn">📥 Download Full Report (PDF)</button>
        <button className="share-btn">📤 Share Report</button>
      </div>
    </div>
  </div>
);

// Main Student Dashboard Component
function StudentDashboard() {
  const [couponCode, setCouponCode] = useState('');
  const [student, setStudent] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showDashboard, setShowDashboard] = useState(false);

  const handleCouponSubmit = (e) => {
    e.preventDefault();
    if (!couponCode.trim()) {
      setError('Please enter a coupon code');
      return;
    }

    setLoading(true);
    setError('');

    // Simulate API call delay
    setTimeout(() => {
      const studentData = STUDENT_DATABASE[couponCode.toUpperCase()];
      if (studentData) {
        setStudent(studentData);
        setShowDashboard(true);
      } else {
        setError('Invalid coupon code. Please check and try again.');
      }
      setLoading(false);
    }, 1000);
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '📋' },
    { id: 'interest', label: 'Interest Assessment', icon: '🎯' },
    { id: 'aptitude', label: 'Aptitude & Abilities', icon: '🧠' },
    { id: 'personality', label: 'Personality', icon: '👤' },
    { id: 'skills', label: 'Skills', icon: '💼' },
    { id: 'performance', label: 'Performance', icon: '📊' },
    { id: 'documents', label: 'Documents', icon: '📁' },
    { id: 'recommendations', label: 'Recommendations', icon: '💡' },
    { id: 'finalReport', label: 'Smart Report', icon: '📑' }
  ];

  const renderTabContent = () => {
    if (!student) return null;

    switch (activeTab) {
      case 'overview': return <OverviewTab student={student} />;
      case 'interest': return <InterestTab student={student} />;
      case 'aptitude': return <AptitudeTab student={student} />;
      case 'personality': return <PersonalityTab student={student} />;
      case 'skills': return <SkillsTab student={student} />;
      case 'performance': return <PerformanceTab student={student} />;
      case 'documents': return <DocumentsTab />;
      case 'recommendations': return <RecommendationsTab student={student} />;
      case 'finalReport': return <FinalReportTab student={student} />;
      default: return <OverviewTab student={student} />;
    }
  };

  // Coupon Entry Screen
  if (!showDashboard) {
    return (
      <div className="student-dashboard">
        <div className="coupon-entry-screen">
          <div className="coupon-container">
            <div className="coupon-header">
              <div className="logo">🎓</div>
              <h1>Student Career Dashboard</h1>
              <p>Enter your unique coupon code to access your psychometric analysis report</p>
            </div>
            <form onSubmit={handleCouponSubmit} className="coupon-form">
              <div className="input-group">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                  placeholder="Enter Student Code (e.g., STU2024-001)"
                  className="coupon-input"
                />
                <button type="submit" className="submit-btn" disabled={loading}>
                  {loading ? 'Loading...' : 'Access Dashboard →'}
                </button>
              </div>
              {error && <div className="error-message">{error}</div>}
            </form>
            <div className="sample-codes">
              <p>Sample Codes for Demo:</p>
              <div className="code-chips">
                <button onClick={() => setCouponCode('STU2024-001')}>STU2024-001</button>
                <button onClick={() => setCouponCode('STU2024-002')}>STU2024-002</button>
                <button onClick={() => setCouponCode('STU2024-003')}>STU2024-003</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main Dashboard View
  return (
    <div className="student-dashboard">
      <div className="dashboard-container">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="profile-card">
            <div className="profile-photo">
              <img src={student.photo} alt={student.fullName} />
            </div>
            <h3>{student.fullName}</h3>
            <p className="class-info">{student.class}</p>
            <div className="profile-details">
              <div className="detail-item">
                <span className="label">Test ID</span>
                <span className="value">{student.testId}</span>
              </div>
              <div className="detail-item">
                <span className="label">Test Date</span>
                <span className="value">{new Date(student.testDate).toLocaleDateString('en-IN')}</span>
              </div>
            </div>
          </div>
          <nav className="sidebar-nav">
            <a href="#" className="nav-item">
              <span>🏠</span> Home
            </a>
            <a href="#" className="nav-item">
              <span>📊</span> My Reports
            </a>
            <a href="#" className="nav-item">
              <span>🎓</span> Colleges
            </a>
            <a href="#" className="nav-item">
              <span>💼</span> Careers
            </a>
            <a href="#" className="nav-item">
              <span>⚙️</span> Settings
            </a>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          {/* Header */}
          <header className="dashboard-header">
            <div className="header-left">
              <h1>Student Dashboard</h1>
              <p>Welcome back, {student.fullName}!</p>
            </div>
            <div className="header-right">
              <div className="search-box">
                <input type="text" placeholder="Search..." />
                <span>🔍</span>
              </div>
              <div className="notification-bell">
                <span>🔔</span>
                <span className="badge">3</span>
              </div>
            </div>
          </header>

          {/* Tabs */}
          <div className="tabs-container">
            <div className="tabs">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span className="tab-icon">{tab.icon}</span>
                  <span className="tab-label">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <section className="tab-content-area">
            {renderTabContent()}
          </section>
        </main>
      </div>
    </div>
  );
}

export default StudentDashboard;
