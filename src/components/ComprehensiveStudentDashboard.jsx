import React, { useState } from 'react';
import { 
  FaUser, 
  FaGraduationCap, 
  FaChartBar, 
  FaBrain, 
  FaLightbulb, 
  FaBriefcase, 
  FaDownload, 
  FaSearch, 
  FaFileAlt, 
  FaCertificate, 
  FaStar,
  FaTrendingUp,
  FaCode,
  FaUsers,
  FaPalette,
  FaHeart,
  FaHandshake,
  FaChartLine,
  FaChartPie,
  FaRadarChart,
  FaTags,
  FaBook,
  FaUniversity,
  FaAward,
  FaClipboardCheck,
  FaUserGraduate,
  FaClock,
  FaTarget,
  FaCheckCircle,
  FaExclamationTriangle,
  FaInfoCircle
} from 'react-icons/fa';

const ComprehensiveStudentDashboard = () => {
  const [couponCode, setCouponCode] = useState('');
  const [studentData, setStudentData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  
  // Sample comprehensive student data structure
  const sampleStudentData = {
    studentInfo: {
      name: "Rahul Sharma",
      class: "12th Grade",
      testId: "PSYCH2024001",
      couponCode: "RAHUL123456",
      testDate: "2024-01-15",
      school: "Delhi Public School"
    },
    summary: {
      topCareerClusters: ["STEM", "Healthcare", "Business"],
      recommendedStreams: ["Science", "Commerce"],
      topInterests: ["Investigative", "Social", "Enterprising"],
      topAbilities: ["Reasoning", "Verbal", "Memory"],
      topPersonality: ["Conscientiousness", "Social Influence", "Adjustment"]
    },
    interestAssessment: {
      realistic: 85,
      investigative: 92,
      artistic: 78,
      social: 88,
      enterprising: 82,
      conventional: 75
    },
    abilities: {
      quantitative: 78,
      spatial: 82,
      memory: 85,
      reasoning: 92,
      verbal: 88,
      attention: 80
    },
    personality: {
      conscientiousness: 90,
      practicalIntelligence: 85,
      adjustment: 82,
      independence: 78,
      socialInfluence: 88
    },
    careerClusters: [
      {
        name: "STEM (Science, Technology, Engineering, Math)",
        description: "Careers involving scientific research, technological innovation, engineering solutions, and mathematical analysis",
        matchPercentage: 92,
        pathways: [
          { name: "Software Engineering", percentage: 95 },
          { name: "Data Science", percentage: 88 },
          { name: "Biotechnology", percentage: 82 }
        ],
        recommendedStreams: ["Science (PCM/PCB)"],
        subjects: ["Mathematics", "Physics", "Chemistry", "Computer Science"],
        education: ["B.Tech", "B.Sc", "M.Tech", "PhD"]
      },
      {
        name: "Healthcare & Medicine",
        description: "Medical and healthcare professions focused on patient care, research, and health services",
        matchPercentage: 88,
        pathways: [
          { name: "Doctor (MBBS)", percentage: 90 },
          { name: "Nursing", percentage: 85 },
          { name: "Medical Research", percentage: 80 }
        ],
        recommendedStreams: ["Science (PCB)"],
        subjects: ["Biology", "Chemistry", "Physics", "Psychology"],
        education: ["MBBS", "B.Sc Nursing", "BPT", "MD/MS"]
      },
      {
        name: "Business & Management",
        description: "Careers in business administration, finance, marketing, and entrepreneurial ventures",
        matchPercentage: 85,
        pathways: [
          { name: "Business Administration", percentage: 88 },
          { name: "Finance & Banking", percentage: 82 },
          { name: "Marketing", percentage: 80 }
        ],
        recommendedStreams: ["Commerce", "Arts"],
        subjects: ["Mathematics", "Economics", "Business Studies", "Accountancy"],
        education: ["BBA", "B.Com", "MBA", "CA/CS"]
      }
    ],
    otherRecommendations: [
      "Education & Training",
      "Human Services",
      "Arts & Design",
      "Media & Communication"
    ],
    careerPaths: {
      helping: 88,
      tech: 92,
      creative: 75,
      business: 85
    },
    skills: {
      technical: ["Python", "JavaScript", "Data Analysis", "Machine Learning", "Web Development"],
      soft: ["Communication", "Leadership", "Problem Solving", "Teamwork", "Critical Thinking"],
      certifications: ["Google Data Analytics", "Python Programming", "Web Development Bootcamp"]
    },
    performance: {
      overallProgress: 85,
      subjects: [
        { name: "Mathematics", score: 92 },
        { name: "Science", score: 88 },
        { name: "English", score: 85 },
        { name: "Social Studies", score: 78 }
      ],
      strengthWeakness: {
        strengths: ["Reasoning", "Verbal Communication", "Analytical Thinking"],
        weaknesses: ["Creative Writing", "Artistic Expression"]
      }
    },
    documents: {
      marksheet: "12th_Marksheet_2024.pdf",
      certificates: ["Science Olympiad", "Coding Competition", "Debate Competition"],
      resume: "Rahul_Sharma_Resume.pdf"
    },
    finalReport: {
      bestCareers: ["Software Engineer", "Data Scientist", "Doctor", "Business Analyst"],
      suggestedCourses: ["B.Tech Computer Science", "MBBS", "BBA", "B.Sc Data Science"],
      colleges: ["IIT Delhi", "AIIMS Delhi", "IIM Ahmedabad", "DU North Campus"],
      skillTips: [
        "Focus on advanced programming languages",
        "Develop strong analytical skills",
        "Improve communication through public speaking",
        "Gain practical experience through internships"
      ]
    }
  };

  const handleCouponSubmit = async (e) => {
    e.preventDefault();
    if (!couponCode.trim()) {
      setError('Please enter a valid coupon code');
      return;
    }

    setLoading(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      if (couponCode.toUpperCase() === 'RAHUL123456') {
        setStudentData(sampleStudentData);
        setActiveTab('overview');
      } else {
        setError('Invalid coupon code. Please try again.');
      }
      setLoading(false);
    }, 1500);
  };

  
  const getScoreColor = (score) => {
    if (score >= 85) return '#10b981';
    if (score >= 70) return '#3b82f6';
    if (score >= 50) return '#f59e0b';
    return '#ef4444';
  };

  const getScoreLevel = (score) => {
    if (score >= 85) return 'Excellent';
    if (score >= 70) return 'Good';
    if (score >= 50) return 'Average';
    return 'Needs Improvement';
  };

  // Render components
  const HeaderSection = () => (
    <div style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '2rem',
      borderRadius: '16px',
      marginBottom: '2rem',
      boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 'bold', margin: '0 0 0.5rem 0' }}>
            {studentData.studentInfo.name}
          </h1>
          <div style={{ display: 'flex', gap: '2rem', fontSize: '1.1rem' }}>
            <span><FaGraduationCap /> {studentData.studentInfo.class}</span>
            <span><FaFileAlt /> Test ID: {studentData.studentInfo.testId}</span>
            <span><FaClock /> {studentData.studentInfo.testDate}</span>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>Coupon Code</div>
          <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{studentData.studentInfo.couponCode}</div>
        </div>
      </div>
    </div>
  );

  const SummarySection = () => (
    <div style={{ marginBottom: '2rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '0 0 1.5rem 0', color: '#1f2937' }}>
        <FaChartBar /> Summary of Results
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
        <div style={{ 
          background: 'linear-gradient(135deg, #667eea, #764ba2)', 
          color: 'white', 
          padding: '1.5rem', 
          borderRadius: '12px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.1rem' }}>Top Career Clusters</h3>
          {studentData.summary.topCareerClusters.map((cluster, index) => (
            <div key={index} style={{ 
              background: 'rgba(255,255,255,0.2)', 
              padding: '0.5rem 1rem', 
              borderRadius: '20px', 
              margin: '0.25rem 0',
              display: 'inline-block'
            }}>
              {cluster}
            </div>
          ))}
        </div>
        
        <div style={{ 
          background: 'linear-gradient(135deg, #f093fb, #f5576c)', 
          color: 'white', 
          padding: '1.5rem', 
          borderRadius: '12px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.1rem' }}>Recommended Streams</h3>
          {studentData.summary.recommendedStreams.map((stream, index) => (
            <div key={index} style={{ 
              background: 'rgba(255,255,255,0.2)', 
              padding: '0.5rem 1rem', 
              borderRadius: '20px', 
              margin: '0.25rem 0',
              display: 'inline-block'
            }}>
              {stream}
            </div>
          ))}
        </div>
        
        <div style={{ 
          background: 'linear-gradient(135deg, #4facfe, #00f2fe)', 
          color: 'white', 
          padding: '1.5rem', 
          borderRadius: '12px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.1rem' }}>Top Interests (RIASEC)</h3>
          {studentData.summary.topInterests.map((interest, index) => (
            <div key={index} style={{ 
              background: 'rgba(255,255,255,0.2)', 
              padding: '0.5rem 1rem', 
              borderRadius: '20px', 
              margin: '0.25rem 0',
              display: 'inline-block'
            }}>
              {interest}
            </div>
          ))}
        </div>
        
        <div style={{ 
          background: 'linear-gradient(135deg, #fa709a, #fee140)', 
          color: 'white', 
          padding: '1.5rem', 
          borderRadius: '12px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.1rem' }}>Top Abilities</h3>
          {studentData.summary.topAbilities.map((ability, index) => (
            <div key={index} style={{ 
              background: 'rgba(255,255,255,0.2)', 
              padding: '0.5rem 1rem', 
              borderRadius: '20px', 
              margin: '0.25rem 0',
              display: 'inline-block'
            }}>
              {ability}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const InterestAssessmentSection = () => (
    <div style={{ marginBottom: '2rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '0 0 1.5rem 0', color: '#1f2937' }}>
        <FaBrain /> Interest Assessment (RIASEC Model)
      </h2>
      <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          {Object.entries(studentData.interestAssessment).map(([key, value]) => (
            <div key={key} style={{ textAlign: 'center' }}>
              <div style={{ 
                height: '120px', 
                display: 'flex', 
                alignItems: 'flex-end', 
                justifyContent: 'center',
                marginBottom: '0.5rem'
              }}>
                <div style={{ 
                  width: '60px', 
                  height: `${value * 1.2}px`, 
                  background: getScoreColor(value),
                  borderRadius: '8px 8px 0 0',
                  transition: 'all 0.3s ease'
                }}></div>
              </div>
              <div style={{ fontWeight: 'bold', textTransform: 'capitalize' }}>{key}</div>
              <div style={{ color: getScoreColor(value), fontWeight: 'bold' }}>{value}%</div>
            </div>
          ))}
        </div>
        
        <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '8px' }}>
          <h4 style={{ margin: '0 0 1rem 0', color: '#374151' }}>Top 3 Interest Areas</h4>
          {Object.entries(studentData.interestAssessment)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 3)
            .map(([key, value], index) => (
              <div key={key} style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                padding: '0.75rem',
                background: 'white',
                borderRadius: '8px',
                marginBottom: '0.5rem'
              }}>
                <span style={{ fontWeight: 'bold', textTransform: 'capitalize' }}>
                  {index + 1}. {key}
                </span>
                <span style={{ color: getScoreColor(value), fontWeight: 'bold' }}>{value}%</span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );

  const AbilitiesSection = () => (
    <div style={{ marginBottom: '2rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '0 0 1.5rem 0', color: '#1f2937' }}>
        <FaChartBar /> Abilities Assessment
      </h2>
      <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
        {Object.entries(studentData.abilities).map(([key, value]) => (
          <div key={key} style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ fontWeight: 'bold', textTransform: 'capitalize' }}>{key}</span>
              <span style={{ color: getScoreColor(value), fontWeight: 'bold' }}>
                {value}% - {getScoreLevel(value)}
              </span>
            </div>
            <div style={{ 
              width: '100%', 
              height: '20px', 
              backgroundColor: '#e5e7eb', 
              borderRadius: '10px',
              overflow: 'hidden'
            }}>
              <div style={{ 
                width: `${value}%`, 
                height: '100%', 
                background: getScoreColor(value),
                borderRadius: '10px',
                transition: 'width 0.5s ease'
              }}></div>
            </div>
            <div style={{ fontSize: '0.9rem', color: '#6b7280', marginTop: '0.25rem' }}>
              {key === 'quantitative' && 'Mathematical reasoning and numerical ability'}
              {key === 'spatial' && 'Visual-spatial reasoning and 3D visualization'}
              {key === 'memory' && 'Information retention and recall capacity'}
              {key === 'reasoning' && 'Logical thinking and problem-solving skills'}
              {key === 'verbal' && 'Language proficiency and communication skills'}
              {key === 'attention' && 'Focus and concentration abilities'}
            </div>
          </div>
        ))}
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '1rem',
          marginTop: '2rem'
        }}>
          <div style={{ background: '#f0fdf4', padding: '1rem', borderRadius: '8px', border: '1px solid #86efac' }}>
            <h4 style={{ margin: '0 0 0.5rem 0', color: '#16a34a' }}>
              <FaCheckCircle /> Strengths
            </h4>
            {studentData.performance.strengthWeakness.strengths.map((strength, index) => (
              <div key={index} style={{ fontSize: '0.9rem', color: '#15803d' }}>• {strength}</div>
            ))}
          </div>
          <div style={{ background: '#fef2f2', padding: '1rem', borderRadius: '8px', border: '1px solid #fca5a5' }}>
            <h4 style={{ margin: '0 0 0.5rem 0', color: '#dc2626' }}>
              <FaExclamationTriangle /> Areas for Improvement
            </h4>
            {studentData.performance.strengthWeakness.weaknesses.map((weakness, index) => (
              <div key={index} style={{ fontSize: '0.9rem', color: '#991b1b' }}>• {weakness}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const PersonalitySection = () => (
    <div style={{ marginBottom: '2rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '0 0 1.5rem 0', color: '#1f2937' }}>
        <FaUser /> Work Style / Personality Assessment
      </h2>
      <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {Object.entries(studentData.personality).map(([key, value]) => (
            <div key={key}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontWeight: 'bold', textTransform: 'capitalize' }}>
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </span>
                <span style={{ color: getScoreColor(value), fontWeight: 'bold' }}>
                  {value}%
                </span>
              </div>
              <div style={{ 
                width: '100%', 
                height: '16px', 
                backgroundColor: '#e5e7eb', 
                borderRadius: '8px',
                overflow: 'hidden'
              }}>
                <div style={{ 
                  width: `${value}%`, 
                  height: '100%', 
                  background: getScoreColor(value),
                  borderRadius: '8px',
                  transition: 'width 0.5s ease'
                }}></div>
              </div>
              <div style={{ fontSize: '0.85rem', color: '#6b7280', marginTop: '0.5rem' }}>
                {key === 'conscientiousness' && 'Organized, disciplined, and goal-oriented behavior'}
                {key === 'practicalIntelligence' && 'Common sense and practical problem-solving ability'}
                {key === 'adjustment' && 'Emotional stability and adaptability to situations'}
                {key === 'independence' && 'Self-reliance and autonomous decision-making'}
                {key === 'socialInfluence' && 'Leadership and ability to influence others'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const CareerClustersSection = () => (
    <div style={{ marginBottom: '2rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '0 0 1.5rem 0', color: '#1f2937' }}>
        <FaBriefcase /> Recommended Career Clusters
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
        {studentData.careerClusters.map((cluster, index) => (
          <div key={index} style={{ 
            background: 'white', 
            padding: '2rem', 
            borderRadius: '12px', 
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            border: `3px solid ${getScoreColor(cluster.matchPercentage)}`
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ margin: 0, fontSize: '1.2rem', color: '#1f2937' }}>{cluster.name}</h3>
              <span style={{ 
                background: getScoreColor(cluster.matchPercentage), 
                color: 'white', 
                padding: '0.25rem 0.75rem', 
                borderRadius: '20px',
                fontWeight: 'bold'
              }}>
                {cluster.matchPercentage}% Match
              </span>
            </div>
            
            <p style={{ color: '#6b7280', marginBottom: '1.5rem', lineHeight: '1.5' }}>
              {cluster.description}
            </p>
            
            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ margin: '0 0 0.75rem 0', color: '#374151' }}>Top Pathways</h4>
              {cluster.pathways.map((pathway, pIndex) => (
                <div key={pIndex} style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  padding: '0.5rem',
                  background: '#f8fafc',
                  borderRadius: '6px',
                  marginBottom: '0.5rem'
                }}>
                  <span>{pathway.name}</span>
                  <span style={{ color: getScoreColor(pathway.percentage), fontWeight: 'bold' }}>
                    {pathway.percentage}%
                  </span>
                </div>
              ))}
            </div>
            
            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ margin: '0 0 0.75rem 0', color: '#374151' }}>Recommended Streams</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {cluster.recommendedStreams.map((stream, sIndex) => (
                  <span key={sIndex} style={{ 
                    background: '#e0e7ff', 
                    color: '#3730a3', 
                    padding: '0.25rem 0.75rem', 
                    borderRadius: '12px',
                    fontSize: '0.9rem'
                  }}>
                    {stream}
                  </span>
                ))}
              </div>
            </div>
            
            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ margin: '0 0 0.75rem 0', color: '#374151' }}>Key Subjects</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {cluster.subjects.map((subject, sIndex) => (
                  <span key={sIndex} style={{ 
                    background: '#f0fdf4', 
                    color: '#166534', 
                    padding: '0.25rem 0.75rem', 
                    borderRadius: '12px',
                    fontSize: '0.9rem'
                  }}>
                    {subject}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h4 style={{ margin: '0 0 0.75rem 0', color: '#374151' }}>Education Options</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {cluster.education.map((edu, eIndex) => (
                  <span key={eIndex} style={{ 
                    background: '#fef3c7', 
                    color: '#92400e', 
                    padding: '0.25rem 0.75rem', 
                    borderRadius: '12px',
                    fontSize: '0.9rem'
                  }}>
                    {edu}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const OtherRecommendationsSection = () => (
    <div style={{ marginBottom: '2rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '0 0 1.5rem 0', color: '#1f2937' }}>
        <FaLightbulb /> Other Career Recommendations
      </h2>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '1rem'
      }}>
        {studentData.otherRecommendations.map((recommendation, index) => (
          <div key={index} style={{ 
            background: 'white', 
            padding: '1.5rem', 
            borderRadius: '12px', 
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            border: '1px solid #e5e7eb',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ 
                width: '40px', 
                height: '40px', 
                borderRadius: '50%', 
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '1.2rem'
              }}>
                {index + 1}
              </div>
              <div>
                <h4 style={{ margin: 0, color: '#1f2937' }}>{recommendation}</h4>
                <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.9rem', color: '#6b7280' }}>
                  Explore opportunities in this field
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const CareerPathsSection = () => (
    <div style={{ marginBottom: '2rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '0 0 1.5rem 0', color: '#1f2937' }}>
        <FaChartLine /> Career Path Ratings
      </h2>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '1.5rem'
      }}>
        {Object.entries(studentData.careerPaths).map(([path, score]) => (
          <div key={path} style={{ 
            background: 'white', 
            padding: '1.5rem', 
            borderRadius: '12px', 
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            textAlign: 'center'
          }}>
            <div style={{ 
              width: '80px', 
              height: '80px', 
              borderRadius: '50%', 
              background: getScoreColor(score),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem auto',
              color: 'white',
              fontSize: '2rem',
              fontWeight: 'bold'
            }}>
              {score}%
            </div>
            <h3 style={{ margin: '0 0 0.5rem 0', color: '#1f2937', textTransform: 'capitalize' }}>
              {path} Path
            </h3>
            <div style={{ 
              width: '100%', 
              height: '8px', 
              backgroundColor: '#e5e7eb', 
              borderRadius: '4px',
              overflow: 'hidden'
            }}>
              <div style={{ 
                width: `${score}%`, 
                height: '100%', 
                background: getScoreColor(score),
                borderRadius: '4px'
              }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const SkillsSection = () => (
    <div style={{ marginBottom: '2rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '0 0 1.5rem 0', color: '#1f2937' }}>
        <FaTags /> Skills Assessment
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
          <h3 style={{ margin: '0 0 1rem 0', color: '#1f2937' }}>Technical Skills</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {studentData.skills.technical.map((skill, index) => (
              <span key={index} style={{ 
                background: '#dbeafe', 
                color: '#1e40af', 
                padding: '0.5rem 1rem', 
                borderRadius: '20px',
                fontSize: '0.9rem',
                fontWeight: '500'
              }}>
                {skill}
              </span>
            ))}
          </div>
        </div>
        
        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
          <h3 style={{ margin: '0 0 1rem 0', color: '#1f2937' }}>Soft Skills</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {studentData.skills.soft.map((skill, index) => (
              <span key={index} style={{ 
                background: '#dcfce7', 
                color: '#166534', 
                padding: '0.5rem 1rem', 
                borderRadius: '20px',
                fontSize: '0.9rem',
                fontWeight: '500'
              }}>
                {skill}
              </span>
            ))}
          </div>
        </div>
        
        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
          <h3 style={{ margin: '0 0 1rem 0', color: '#1f2937' }}>Certifications</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {studentData.skills.certifications.map((cert, index) => (
              <span key={index} style={{ 
                background: '#fef3c7', 
                color: '#92400e', 
                padding: '0.5rem 1rem', 
                borderRadius: '20px',
                fontSize: '0.9rem',
                fontWeight: '500'
              }}>
                <FaCertificate /> {cert}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const PerformanceSection = () => (
    <div style={{ marginBottom: '2rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '0 0 1.5rem 0', color: '#1f2937' }}>
        <FaChartLine /> Performance Analytics
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
          <h3 style={{ margin: '0 0 1rem 0', color: '#1f2937' }}>Overall Progress</h3>
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <div style={{ 
              width: '120px', 
              height: '120px', 
              borderRadius: '50%', 
              background: `conic-gradient(${getScoreColor(studentData.performance.overallProgress)} ${studentData.performance.overallProgress * 3.6}deg, #e5e7eb 0deg)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto'
            }}>
              <div style={{ 
                width: '100px', 
                height: '100px', 
                borderRadius: '50%', 
                background: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column'
              }}>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: getScoreColor(studentData.performance.overallProgress) }}>
                  {studentData.performance.overallProgress}%
                </div>
                <div style={{ fontSize: '0.9rem', color: '#6b7280' }}>Complete</div>
              </div>
            </div>
          </div>
        </div>
        
        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
          <h3 style={{ margin: '0 0 1rem 0', color: '#1f2937' }}>Subject-wise Performance</h3>
          {studentData.performance.subjects.map((subject, index) => (
            <div key={index} style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                <span style={{ fontWeight: '500' }}>{subject.name}</span>
                <span style={{ color: getScoreColor(subject.score), fontWeight: 'bold' }}>{subject.score}%</span>
              </div>
              <div style={{ 
                width: '100%', 
                height: '8px', 
                backgroundColor: '#e5e7eb', 
                borderRadius: '4px',
                overflow: 'hidden'
              }}>
                <div style={{ 
                  width: `${subject.score}%`, 
                  height: '100%', 
                  background: getScoreColor(subject.score),
                  borderRadius: '4px'
                }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const DocumentsSection = () => (
    <div style={{ marginBottom: '2rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '0 0 1.5rem 0', color: '#1f2937' }}>
        <FaFileAlt /> Documents
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
          <h3 style={{ margin: '0 0 1rem 0', color: '#1f2937' }}>Academic Documents</h3>
          <div style={{ space: '1rem' }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '1rem', 
              padding: '1rem', 
              background: '#f8fafc', 
              borderRadius: '8px',
              marginBottom: '1rem',
              cursor: 'pointer'
            }}>
              <FaFileAlt style={{ color: '#3b82f6', fontSize: '1.5rem' }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 'bold' }}>{studentData.documents.marksheet}</div>
                <div style={{ fontSize: '0.9rem', color: '#6b7280' }}>12th Grade Marksheet</div>
              </div>
              <FaDownload style={{ color: '#6b7280', cursor: 'pointer' }} />
            </div>
            
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '1rem', 
              padding: '1rem', 
              background: '#f8fafc', 
              borderRadius: '8px',
              cursor: 'pointer'
            }}>
              <FaFileAlt style={{ color: '#3b82f6', fontSize: '1.5rem' }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 'bold' }}>{studentData.documents.resume}</div>
                <div style={{ fontSize: '0.9rem', color: '#6b7280' }}>Personal Resume</div>
              </div>
              <FaDownload style={{ color: '#6b7280', cursor: 'pointer' }} />
            </div>
          </div>
        </div>
        
        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
          <h3 style={{ margin: '0 0 1rem 0', color: '#1f2937' }}>Certificates</h3>
          <div style={{ space: '1rem' }}>
            {studentData.documents.certificates.map((cert, index) => (
              <div key={index} style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '1rem', 
                padding: '1rem', 
                background: '#f8fafc', 
                borderRadius: '8px',
                marginBottom: '1rem',
                cursor: 'pointer'
              }}>
                <FaCertificate style={{ color: '#f59e0b', fontSize: '1.5rem' }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 'bold' }}>{cert}</div>
                  <div style={{ fontSize: '0.9rem', color: '#6b7280' }}>Achievement Certificate</div>
                </div>
                <FaDownload style={{ color: '#6b7280', cursor: 'pointer' }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const FinalReportSection = () => (
    <div style={{ marginBottom: '2rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '0 0 1.5rem 0', color: '#1f2937' }}>
        <FaClipboardCheck /> Final Smart Report
      </h2>
      <div style={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
        color: 'white', 
        padding: '2rem', 
        borderRadius: '16px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <div>
            <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.2rem' }}>Best Career Options</h3>
            {studentData.finalReport.bestCareers.map((career, index) => (
              <div key={index} style={{ 
                background: 'rgba(255,255,255,0.2)', 
                padding: '0.75rem', 
                borderRadius: '8px', 
                marginBottom: '0.5rem',
                backdropFilter: 'blur(10px)'
              }}>
                {index + 1}. {career}
              </div>
            ))}
          </div>
          
          <div>
            <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.2rem' }}>Suggested Courses</h3>
            {studentData.finalReport.suggestedCourses.map((course, index) => (
              <div key={index} style={{ 
                background: 'rgba(255,255,255,0.2)', 
                padding: '0.75rem', 
                borderRadius: '8px', 
                marginBottom: '0.5rem',
                backdropFilter: 'blur(10px)'
              }}>
                {course}
              </div>
            ))}
          </div>
          
          <div>
            <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.2rem' }}>Recommended Colleges</h3>
            {studentData.finalReport.colleges.map((college, index) => (
              <div key={index} style={{ 
                background: 'rgba(255,255,255,0.2)', 
                padding: '0.75rem', 
                borderRadius: '8px', 
                marginBottom: '0.5rem',
                backdropFilter: 'blur(10px)'
              }}>
                {college}
              </div>
            ))}
          </div>
        </div>
        
        <div style={{ marginTop: '2rem' }}>
          <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.2rem' }}>Skill Improvement Tips</h3>
          {studentData.finalReport.skillTips.map((tip, index) => (
            <div key={index} style={{ 
              background: 'rgba(255,255,255,0.2)', 
              padding: '0.75rem', 
              borderRadius: '8px', 
              marginBottom: '0.5rem',
              backdropFilter: 'blur(10px)'
            }}>
              <FaCheckCircle style={{ marginRight: '0.5rem' }} />
              {tip}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Tab navigation
  const tabs = [
    { id: 'overview', label: 'Overview', icon: FaChartBar },
    { id: 'interest', label: 'Interest', icon: FaBrain },
    { id: 'abilities', label: 'Abilities', icon: FaChartLine },
    { id: 'personality', label: 'Personality', icon: FaUser },
    { id: 'recommendations', label: 'Recommendations', icon: FaBriefcase },
    { id: 'skills', label: 'Skills', icon: FaTags },
    { id: 'performance', label: 'Performance', icon: FaChartLine },
    { id: 'documents', label: 'Documents', icon: FaFileAlt },
    { id: 'report', label: 'Final Report', icon: FaClipboardCheck }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <>
            <HeaderSection />
            <SummarySection />
            <CareerPathsSection />
          </>
        );
      case 'interest':
        return <InterestAssessmentSection />;
      case 'abilities':
        return <AbilitiesSection />;
      case 'personality':
        return <PersonalitySection />;
      case 'recommendations':
        return (
          <>
            <CareerClustersSection />
            <OtherRecommendationsSection />
          </>
        );
      case 'skills':
        return <SkillsSection />;
      case 'performance':
        return <PerformanceSection />;
      case 'documents':
        return <DocumentsSection />;
      case 'report':
        return <FinalReportSection />;
      default:
        return <HeaderSection />;
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      {/* Header */}
      <header style={{ 
        background: 'white', 
        borderBottom: '1px solid #e5e7eb', 
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          padding: '1rem 2rem',
          maxWidth: '1400px',
          margin: '0 auto'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ 
              width: '40px', 
              height: '40px', 
              borderRadius: '8px', 
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '1.5rem'
            }}>
              🎓
            </div>
            <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 'bold', color: '#1f2937' }}>
              Student Career Dashboard
            </h1>
          </div>
          
          {studentData && (
            <button style={{
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              color: 'white',
              border: 'none',
              padding: '0.75rem 1.5rem',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <FaDownload /> Download PDF
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem' }}>
        {!studentData ? (
          // Coupon Code Input
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            minHeight: 'calc(100vh - 200px)'
          }}>
            <div style={{ 
              background: 'white', 
              padding: '3rem', 
              borderRadius: '16px', 
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
              textAlign: 'center',
              maxWidth: '500px',
              width: '100%'
            }}>
              <div style={{ 
                width: '80px', 
                height: '80px', 
                borderRadius: '50%', 
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 2rem auto',
                color: 'white',
                fontSize: '2rem'
              }}>
                🎓
              </div>
              
              <h2 style={{ margin: '0 0 1rem 0', color: '#1f2937' }}>
                Enter Your Unique Coupon Code
              </h2>
              <p style={{ margin: '0 0 2rem 0', color: '#6b7280' }}>
                Access your personalized psychometric career report
              </p>
              
              <form onSubmit={handleCouponSubmit}>
                <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
                  <FaSearch style={{ 
                    position: 'absolute', 
                    left: '1rem', 
                    top: '50%', 
                    transform: 'translateY(-50%)',
                    color: '#9ca3af'
                  }} />
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="Enter coupon code (e.g., RAHUL123456)"
                    style={{
                      width: '100%',
                      padding: '1rem 1rem 1rem 3rem',
                      border: '2px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      outline: 'none',
                      transition: 'border-color 0.3s ease'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#667eea'}
                    onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                  />
                </div>
                
                {error && (
                  <div style={{ 
                    background: '#fef2f2', 
                    color: '#dc2626', 
                    padding: '0.75rem', 
                    borderRadius: '8px', 
                    marginBottom: '1rem',
                    fontSize: '0.9rem'
                  }}>
                    {error}
                  </div>
                )}
                
                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    width: '100%',
                    background: loading ? '#9ca3af' : 'linear-gradient(135deg, #667eea, #764ba2)',
                    color: 'white',
                    border: 'none',
                    padding: '1rem',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {loading ? (
                    <span>Loading...</span>
                  ) : (
                    <span>Generate Report</span>
                  )}
                </button>
              </form>
              
              <div style={{ marginTop: '2rem', fontSize: '0.9rem', color: '#6b7280' }}>
                <p style={{ margin: '0 0 0.5rem 0' }}>Demo Code: <strong>RAHUL123456</strong></p>
                <p style={{ margin: 0 }}>Contact support for assistance with your coupon code</p>
              </div>
            </div>
          </div>
        ) : (
          // Dashboard Content
          <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '2rem' }}>
            {/* Sidebar */}
            <aside style={{ 
              background: 'white', 
              padding: '1.5rem', 
              borderRadius: '12px', 
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
              height: 'fit-content',
              position: 'sticky',
              top: '100px'
            }}>
              {/* Profile Card */}
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <div style={{ 
                  width: '80px', 
                  height: '80px', 
                  borderRadius: '50%', 
                  background: 'linear-gradient(135deg, #667eea, #764ba2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1rem auto',
                  color: 'white',
                  fontSize: '2rem',
                  fontWeight: 'bold'
                }}>
                  {studentData.studentInfo.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 style={{ margin: '0 0 0.5rem 0', color: '#1f2937' }}>
                  {studentData.studentInfo.name}
                </h3>
                <p style={{ margin: '0 0 0.5rem 0', color: '#6b7280' }}>
                  {studentData.studentInfo.class}
                </p>
                <p style={{ margin: 0, fontSize: '0.9rem', color: '#6b7280' }}>
                  {studentData.studentInfo.school}
                </p>
              </div>
              
              {/* Quick Stats */}
              <div style={{ marginBottom: '2rem' }}>
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: '1fr 1fr', 
                  gap: '1rem',
                  textAlign: 'center'
                }}>
                  <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#667eea' }}>
                      {studentData.performance.overallProgress}%
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#6b7280' }}>Progress</div>
                  </div>
                  <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#10b981' }}>
                      {studentData.careerClusters.length}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#6b7280' }}>Clusters</div>
                  </div>
                </div>
              </div>
              
              {/* Tab Navigation */}
              <nav>
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      padding: '0.75rem',
                      border: 'none',
                      borderRadius: '8px',
                      background: activeTab === tab.id ? '#667eea' : 'transparent',
                      color: activeTab === tab.id ? 'white' : '#6b7280',
                      cursor: 'pointer',
                      marginBottom: '0.5rem',
                      transition: 'all 0.3s ease',
                      fontSize: '0.9rem',
                      fontWeight: activeTab === tab.id ? 'bold' : 'normal'
                    }}
                  >
                    <tab.icon />
                    {tab.label}
                  </button>
                ))}
              </nav>
            </aside>
            
            {/* Main Content Area */}
            <div>
              {renderTabContent()}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ComprehensiveStudentDashboard;
