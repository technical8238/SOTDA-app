import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { generateTestResult, validateAllQuestionsAnswered } from '../utils/careerRecommendationEngine.js';
import questionsData from '../data/questions.json';
import psychometricQuestions from '../data/psychometricQuestions.json';
import { ratingOptions } from '../utils/questionData.js';
import { updateStudentTestResult } from '../utils/studentManagement.js';
import Graph from './Graph.jsx';
import {
  FaBrain, FaClock, FaCheckCircle, FaArrowRight, FaArrowLeft,
  FaChartBar, FaUser, FaLightbulb, FaPuzzlePiece, FaTrophy,
  FaRedo, FaHome, FaPlay, FaSave, FaUndo
} from 'react-icons/fa';

const PSYCH_CATEGORIES = {
  personality: { label: 'Personality', icon: FaUser, color: '#2196F3', bg: '#E3F2FD' },
  aptitude: { label: 'Aptitude', icon: FaPuzzlePiece, color: '#4CAF50', bg: '#E8F5E9' },
  interest: { label: 'Interest', icon: FaLightbulb, color: '#FF9800', bg: '#FFF3E0' },
  decision: { label: 'Decision Making', icon: FaChartBar, color: '#9C27B0', bg: '#F3E5F5' }
};

const CareerTest = ({ onComplete, studentInfo }) => {
  const navigate = useNavigate();
  const [currentCategoryIndex, setCurrentCategoryIndex] = useState(0);
  const [responses, setResponses] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [savedProgress, setSavedProgress] = useState(null);
  const [showValidationMessage, setShowValidationMessage] = useState(false);
  const [selectedTest, setSelectedTest] = useState(null);
  // Psychometric test state
  const [psychCurrentQ, setPsychCurrentQ] = useState(0);
  const [psychResponses, setPsychResponses] = useState({});
  const [psychTimeElapsed, setPsychTimeElapsed] = useState(0);
  const [psychTimerActive, setPsychTimerActive] = useState(false);
  const [psychPhase, setPsychPhase] = useState('intro'); // intro | test | results
  const testListRef = useRef(null);
  const location = useLocation();

  const testList = useMemo(() => [
    { id: 'career-assessment', name: 'Career Assessment Test', description: 'Discover your ideal career path based on interests and skills.' },
    { id: 'aptitude', name: 'Aptitude Test', description: 'Test your skills and abilities.' },
    { id: 'psychometric', name: 'Psychometric Test', description: 'Analyze personality traits and career fit.' }
  ], []);

  // Group questions by category
  const groupQuestionsByCategory = (questions) => {
    const grouped = {};
    questions.forEach(question => {
      const category = question.category;
      if (!grouped[category]) {
        grouped[category] = [];
      }
      grouped[category].push(question);
    });
    return grouped;
  };

  const groupedQuestions = groupQuestionsByCategory(questionsData.questions);
  const categories = Object.keys(groupedQuestions);
  const currentCategory = categories[currentCategoryIndex];
  const currentQuestions = groupedQuestions[currentCategory] || [];

  // Scroll to test list if requested
  useEffect(() => {
    if (location.state && location.state.scrollToList && testListRef.current) {
      setTimeout(() => {
        testListRef.current.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  }, [location, testListRef, testList]);

  // Load saved progress from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('careerTestProgress');
    if (saved) {
      try {
        const progress = JSON.parse(saved);
        setTimeout(() => {
          setSavedProgress(progress);
          setResponses(progress.responses || {});
          setCurrentCategoryIndex(progress.currentCategoryIndex || 0);
        }, 0);
      } catch (error) {
        console.error('Error loading saved progress:', error);
      }
    }
  }, []);

  // Save progress to localStorage
  useEffect(() => {
    if (Object.keys(responses).length > 0) {
      const progress = {
        responses,
        currentCategoryIndex,
        timestamp: new Date().toISOString()
      };
      localStorage.setItem('careerTestProgress', JSON.stringify(progress));
    }
  }, [responses, currentCategoryIndex]);

  const handleResponse = (questionId, score) => {
    setResponses(prev => ({
      ...prev,
      [questionId]: score
    }));
    setShowValidationMessage(false);
  };

  // Check if all questions in current category are answered
  const areAllQuestionsAnswered = () => {
    return currentQuestions.every(q => responses[q.id] !== undefined);
  };

  const handleNext = () => {
    if (!areAllQuestionsAnswered()) {
      setShowValidationMessage(true);
      return;
    }

    if (currentCategoryIndex < categories.length - 1) {
      setCurrentCategoryIndex(currentCategoryIndex + 1);
      setShowValidationMessage(false);
    } else {
      handleSubmitTest();
    }
  };

  const handlePrevious = () => {
    if (currentCategoryIndex > 0) {
      setCurrentCategoryIndex(currentCategoryIndex - 1);
      setShowValidationMessage(false);
    }
  };

  const handleSubmitTest = async () => {
    if (!validateAllQuestionsAnswered(responses, questionsData.questions.length)) {
      setShowValidationMessage(true);
      return;
    }

    setIsLoading(true);

    // Simulate processing time
    setTimeout(() => {
      const testResult = generateTestResult(responses, questionsData.questions);
      testResult.responses = responses;
      testResult.studentInfo = studentInfo;
      testResult.completedAt = new Date().toISOString();

      // Save test results with coupon code if student is logged in
      const currentUser = localStorage.getItem('currentUser');
      if (currentUser) {
        try {
          const user = JSON.parse(currentUser);
          if (user.couponCode) {
            updateStudentTestResult(user.couponCode, testResult);
          }
        } catch (error) {
          console.error('Error saving test results:', error);
        }
      }

      setShowResults(true);
      setIsLoading(false);
      onComplete(testResult);

      // Clear saved progress
      localStorage.removeItem('careerTestProgress');
    }, 2000);
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset the test? All progress will be lost.')) {
      setResponses({});
      setCurrentCategoryIndex(0);
      setShowResults(false);
      setShowValidationMessage(false);
      localStorage.removeItem('careerTestProgress');
    }
  };

  const handleSaveProgress = () => {
    const progress = {
      responses,
      currentCategoryIndex,
      timestamp: new Date().toISOString()
    };
    localStorage.setItem('careerTestProgress', JSON.stringify(progress));
    alert('Progress saved successfully!');
  };

  // === PSYCHOMETRIC TEST FUNCTIONS ===
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Timer effect for psychometric test
  useEffect(() => {
    let interval;
    if (psychTimerActive) {
      interval = setInterval(() => {
        setPsychTimeElapsed(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [psychTimerActive]);

  const psychCategoryStats = useMemo(() => {
    const stats = {};
    Object.keys(PSYCH_CATEGORIES).forEach(cat => {
      stats[cat] = { total: 0, answered: 0, score: 0, maxScore: 0 };
    });
    psychometricQuestions.forEach((q, idx) => {
      stats[q.category].total++;
      stats[q.category].maxScore += 4;
      if (psychResponses[idx] !== undefined) {
        stats[q.category].answered++;
        const selectedOption = q.options.find(o => o.text === psychResponses[idx]);
        if (selectedOption) stats[q.category].score += selectedOption.score;
      }
    });
    return stats;
  }, [psychResponses]);

  const psychOverallProgress = useMemo(() => {
    return Math.round((Object.keys(psychResponses).length / psychometricQuestions.length) * 100);
  }, [psychResponses]);

  const handlePsychStart = () => {
    setPsychPhase('test');
    setPsychTimerActive(true);
    setPsychTimeElapsed(0);
    setPsychCurrentQ(0);
  };

  const handlePsychSelectOption = (questionIdx, optionText) => {
    setPsychResponses(prev => ({ ...prev, [questionIdx]: optionText }));
  };

  const handlePsychNext = () => {
    if (psychCurrentQ < psychometricQuestions.length - 1) {
      setPsychCurrentQ(prev => prev + 1);
    }
  };

  const handlePsychPrev = () => {
    if (psychCurrentQ > 0) {
      setPsychCurrentQ(prev => prev - 1);
    }
  };

  const handlePsychSubmit = () => {
    setPsychTimerActive(false);
    setPsychPhase('results');
  };

  const handlePsychRetake = () => {
    setPsychResponses({});
    setPsychCurrentQ(0);
    setPsychTimeElapsed(0);
    setPsychPhase('intro');
  };

  const getPsychCategoryPercentage = (cat) => {
    const stat = psychCategoryStats[cat];
    return stat.maxScore > 0 ? Math.round((stat.score / stat.maxScore) * 100) : 0;
  };

  const getPsychCategoryLevel = (percentage) => {
    if (percentage >= 80) return { label: 'Excellent', color: '#4CAF50' };
    if (percentage >= 60) return { label: 'Good', color: '#2196F3' };
    if (percentage >= 40) return { label: 'Average', color: '#FF9800' };
    return { label: 'Needs Improvement', color: '#F44336' };
  };

  const getPsychOverallScore = () => {
    let totalScore = 0, maxScore = 0;
    Object.values(psychCategoryStats).forEach(s => {
      totalScore += s.score;
      maxScore += s.maxScore;
    });
    return maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;
  };

  const getPsychPersonalityType = () => {
    const scores = Object.entries(PSYCH_CATEGORIES).map(([cat]) => ({
      category: cat,
      percentage: getPsychCategoryPercentage(cat)
    }));
    const dominant = scores.sort((a, b) => b.percentage - a.percentage)[0];
    const types = {
      personality: { type: 'The Leader', desc: 'Strong interpersonal skills, self-awareness, and emotional maturity.' },
      aptitude: { type: 'The Analyst', desc: 'Excellent logical reasoning, numerical ability, and problem-solving skills.' },
      interest: { type: 'The Explorer', desc: 'Clear interests and passions driving career direction.' },
      decision: { type: 'The Strategist', desc: 'Strong decision-making ability with ethical reasoning and practical judgment.' }
    };
    return types[dominant.category];
  };

  const getCategoryProgressPercentage = () => {
    const answeredInCategory = currentQuestions.filter(q => responses[q.id] !== undefined).length;
    return Math.round((answeredInCategory / currentQuestions.length) * 100);
  };

  const getTotalProgressPercentage = () => {
    return Math.round((Object.keys(responses).length / questionsData.questions.length) * 100);
  };

  const getAnsweredCount = () => {
    return Object.keys(responses).length;
  };


  // Test selection UI
  if (!selectedTest) {
    return (
      <div className="container" style={{ marginTop: 100, minHeight: '60vh' }}>
        <h2 className="mb-4 text-center">Available Career Tests</h2>
        <div ref={testListRef}></div>
        {testList.length === 0 ? (
          <div className="alert alert-warning text-center">No tests available right now.</div>
        ) : (
          <div className="row justify-content-center">
            {testList.map(test => {
              const testIcons = {
                'career-assessment': FaTrophy,
                'aptitude': FaPuzzlePiece,
                'psychometric': FaBrain
              };
              const testColors = {
                'career-assessment': '#2196F3',
                'aptitude': '#4CAF50',
                'psychometric': '#9C27B0'
              };
              const TestIcon = testIcons[test.id] || FaChartBar;
              const testColor = testColors[test.id] || '#667eea';
              return (
                <div
                  key={test.id}
                  className="col-md-5 m-2 p-4 border rounded shadow-sm"
                  style={{
                    background: '#f8fafc',
                    border: `2px solid ${testColor}`,
                    boxShadow: `0 2px 8px ${testColor}22`,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    outline: 'none',
                    fontWeight: 500
                  }}
                  tabIndex={0}
                  onClick={() => setSelectedTest(test)}
                  onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && setSelectedTest(test)}
                >
                  <div className="d-flex align-items-center mb-3">
                    <div style={{ width: 48, height: 48, borderRadius: 12, background: `${testColor}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                      <TestIcon style={{ color: testColor, fontSize: 22 }} />
                    </div>
                    <div>
                      <h5 className="mb-0" style={{ color: testColor }}>{test.name}</h5>
                      <span className="text-muted small">{test.id === 'psychometric' ? '100 Questions' : test.id === 'career-assessment' ? '99 Questions' : '25 Questions'}</span>
                    </div>
                  </div>
                  <div className="mb-3 text-muted">{test.description}</div>
                  <button className="btn text-white mt-2" style={{ background: testColor }}>
                    <FaPlay className="me-2" />Start Test
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // === PSYCHOMETRIC TEST RENDERING ===
  if (selectedTest.id === 'psychometric') {
    // INTRO
    if (psychPhase === 'intro') {
      return (
        <div style={{ marginTop: 80, padding: '20px', background: 'linear-gradient(135deg, #f5f7fa 0%, #e8ecf1 100%)', minHeight: 'calc(100vh - 80px)' }}>
          <div className="container" style={{ maxWidth: 800 }}>
            <div style={{ background: 'white', borderRadius: 20, padding: '50px 40px', boxShadow: '0 10px 40px rgba(0,0,0,0.08)' }}>
              <div className="text-center mb-4">
                <button className="btn btn-outline-secondary btn-sm mb-3" onClick={() => setSelectedTest(null)}>
                  <FaArrowLeft className="me-1" /> Back to Tests
                </button>
              </div>
              <div className="text-center mb-4">
                <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg, #9C27B0, #7B1FA2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                  <FaBrain style={{ fontSize: 36, color: 'white' }} />
                </div>
                <h1 style={{ fontSize: 32, fontWeight: 700, color: '#1a1a2e' }}>Psychometric Assessment</h1>
                <p className="text-muted">Discover your personality, aptitude, interests, and decision-making style</p>
              </div>
              <div className="d-flex justify-content-center gap-4 mb-4 flex-wrap">
                <div className="d-flex align-items-center gap-2"><FaClock style={{ color: '#2196F3', fontSize: 20 }} /><div><strong>20-30 min</strong><br /><small className="text-muted">Estimated Time</small></div></div>
                <div className="d-flex align-items-center gap-2"><FaCheckCircle style={{ color: '#4CAF50', fontSize: 20 }} /><div><strong>100 Questions</strong><br /><small className="text-muted">4 Categories</small></div></div>
                <div className="d-flex align-items-center gap-2"><FaTrophy style={{ color: '#FF9800', fontSize: 20 }} /><div><strong>Detailed Report</strong><br /><small className="text-muted">Instant Results</small></div></div>
              </div>
              <div className="row g-3 mb-4">
                {Object.entries(PSYCH_CATEGORIES).map(([key, cat]) => {
                  const IconComp = cat.icon;
                  return (
                    <div key={key} className="col-6 col-md-3">
                      <div className="text-center p-3 rounded" style={{ background: cat.bg, border: `2px solid transparent`, transition: '0.3s' }}>
                        <IconComp style={{ color: cat.color, fontSize: 24, marginBottom: 8 }} />
                        <h6 className="mb-1">{cat.label}</h6>
                        <small className="text-muted">25 Questions</small>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div style={{ background: '#f8f9fa', borderRadius: 12, padding: 20, marginBottom: 20 }}>
                <h5>Instructions</h5>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  <li className="mb-1">✓ Answer honestly — no right or wrong answers for personality & interest questions.</li>
                  <li className="mb-1">✓ For aptitude questions, select the most accurate answer.</li>
                  <li className="mb-1">✓ You can navigate back and forth between questions.</li>
                  <li className="mb-1">✓ Your progress is saved automatically as you go.</li>
                  <li>✓ Take your time and read each question carefully.</li>
                </ul>
              </div>
              <button className="btn btn-lg w-100 text-white" style={{ background: 'linear-gradient(135deg, #9C27B0, #7B1FA2)', borderRadius: 12, fontWeight: 600 }} onClick={handlePsychStart}>
                Start Assessment <FaArrowRight className="ms-2" />
              </button>
            </div>
          </div>
        </div>
      );
    }

    // RESULTS
    if (psychPhase === 'results') {
      const overallScore = getPsychOverallScore();
      const personalityType = getPsychPersonalityType();
      const overallLevel = getPsychCategoryLevel(overallScore);
      return (
        <div style={{ marginTop: 80, padding: '20px', background: 'linear-gradient(135deg, #f5f7fa 0%, #e8ecf1 100%)', minHeight: 'calc(100vh - 80px)' }}>
          <div className="container" style={{ maxWidth: 800 }}>
            <div style={{ background: 'white', borderRadius: 20, padding: '50px 40px', boxShadow: '0 10px 40px rgba(0,0,0,0.08)' }}>
              <div className="text-center mb-4">
                <FaTrophy style={{ fontSize: 48, color: '#FFD700', marginBottom: 15 }} />
                <h1 style={{ fontSize: 28, fontWeight: 700, color: '#1a1a2e' }}>Assessment Complete!</h1>
                <p className="text-muted">Here's your comprehensive psychometric profile</p>
              </div>
              <div className="d-flex align-items-center gap-4 p-4 rounded mb-4 flex-wrap" style={{ background: 'linear-gradient(135deg, #f8f9ff, #eef2ff)' }}>
                <div style={{ position: 'relative', width: 140, height: 140, flexShrink: 0 }}>
                  <svg viewBox="0 0 36 36" style={{ transform: 'rotate(-90deg)', width: '100%', height: '100%' }}>
                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#e0e0e0" strokeWidth="3" />
                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke={overallLevel.color} strokeWidth="3" strokeDasharray={`${overallScore}, 100`} />
                  </svg>
                  <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
                    <span style={{ display: 'block', fontSize: 28, fontWeight: 700, color: '#1a1a2e' }}>{overallScore}%</span>
                    <small className="text-muted" style={{ textTransform: 'uppercase', fontSize: 11 }}>Overall</small>
                  </div>
                </div>
                <div>
                  <h3 style={{ color: '#9C27B0', fontWeight: 700 }}>{personalityType.type}</h3>
                  <p className="text-muted mb-1">{personalityType.desc}</p>
                  <small className="text-muted">Time taken: {formatTime(psychTimeElapsed)}</small>
                </div>
              </div>
              <div className="mb-4">
                {Object.entries(PSYCH_CATEGORIES).map(([key, cat]) => {
                  const percentage = getPsychCategoryPercentage(key);
                  const level = getPsychCategoryLevel(percentage);
                  const stat = psychCategoryStats[key];
                  const IconComp = cat.icon;
                  return (
                    <div key={key} className="p-3 rounded mb-2" style={{ border: '1px solid #e8e8e8' }}>
                      <div className="d-flex align-items-center gap-2 mb-2">
                        <div style={{ width: 36, height: 36, borderRadius: 8, background: cat.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <IconComp style={{ color: cat.color }} />
                        </div>
                        <div className="flex-grow-1">
                          <h6 className="mb-0">{cat.label}</h6>
                          <small className="text-muted">{stat.answered}/{stat.total} answered</small>
                        </div>
                        <strong style={{ color: level.color, fontSize: 20 }}>{percentage}%</strong>
                      </div>
                      <div style={{ height: 8, background: '#e0e0e0', borderRadius: 4, overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${percentage}%`, background: cat.color, borderRadius: 4, transition: 'width 0.5s' }}></div>
                      </div>
                      <small style={{ color: level.color, fontWeight: 600 }}>{level.label}</small>
                    </div>
                  );
                })}
              </div>
              <div className="d-flex gap-3 justify-content-center">
                <button className="btn btn-outline-primary" onClick={handlePsychRetake}><FaRedo className="me-1" /> Retake</button>
                <button className="btn btn-primary" onClick={() => navigate('/')}><FaHome className="me-1" /> Go Home</button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // TEST PHASE
    const question = psychometricQuestions[psychCurrentQ];
    const catInfo = PSYCH_CATEGORIES[question.category];
    const CatIcon = catInfo.icon;
    const isAnswered = psychResponses[psychCurrentQ] !== undefined;
    const isLastQuestion = psychCurrentQ === psychometricQuestions.length - 1;
    const allAnswered = Object.keys(psychResponses).length === psychometricQuestions.length;

    return (
      <div style={{ marginTop: 80, padding: '20px', background: '#f5f7fa', minHeight: 'calc(100vh - 80px)' }}>
        <div className="container" style={{ maxWidth: 900 }}>
          {/* Top Bar */}
          <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
            <div className="d-flex align-items-center gap-3">
              <button className="btn btn-outline-secondary btn-sm" onClick={() => { setSelectedTest(null); setPsychPhase('intro'); }}>
                <FaArrowLeft className="me-1" /> Back
              </button>
              <span className="badge" style={{ background: catInfo.bg, color: catInfo.color, fontSize: 14, padding: '8px 16px', borderRadius: 50 }}>
                <CatIcon className="me-1" /> {catInfo.label}
              </span>
              <span className="text-muted">Q{psychCurrentQ + 1} of {psychometricQuestions.length}</span>
            </div>
            <div className="d-flex align-items-center gap-1" style={{ background: 'white', padding: '8px 16px', borderRadius: 50, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
              <FaClock /> <strong>{formatTime(psychTimeElapsed)}</strong>
            </div>
          </div>

          {/* Progress */}
          <div className="mb-2">
            <div style={{ height: 8, background: '#e0e0e0', borderRadius: 4, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${psychOverallProgress}%`, background: 'linear-gradient(90deg, #9C27B0, #4CAF50)', borderRadius: 4, transition: 'width 0.3s' }}></div>
            </div>
            <small className="text-muted d-block text-end mt-1">{psychOverallProgress}% Complete</small>
          </div>

          {/* Category Progress */}
          <div className="d-flex justify-content-center gap-3 mb-3 flex-wrap">
            {Object.entries(PSYCH_CATEGORIES).map(([key, cat]) => {
              const stat = psychCategoryStats[key];
              const IconComp = cat.icon;
              return (
                <span key={key} className="d-flex align-items-center gap-1" style={{ color: cat.color, fontSize: 13, fontWeight: 500 }}>
                  <IconComp style={{ fontSize: 14 }} /> {stat.answered}/{stat.total}
                </span>
              );
            })}
          </div>

          {/* Question Card */}
          <div style={{ background: 'white', borderRadius: 16, padding: 35, boxShadow: '0 4px 20px rgba(0,0,0,0.06)', marginBottom: 20 }}>
            <div className="d-flex align-items-center gap-2 mb-3">
              <span style={{ fontSize: 13, fontWeight: 700, color: '#9C27B0', background: '#F3E5F5', padding: '4px 12px', borderRadius: 50 }}>Q{question.id}</span>
              <span style={{ fontSize: 12, fontWeight: 600, background: catInfo.bg, color: catInfo.color, padding: '4px 12px', borderRadius: 50 }}>{catInfo.label}</span>
            </div>
            <h2 style={{ fontSize: 20, fontWeight: 600, color: '#1a1a2e', lineHeight: 1.5, marginBottom: 25 }}>{question.question}</h2>
            <div className="d-flex flex-column gap-3">
              {question.options.map((option, idx) => (
                <button
                  key={idx}
                  className="d-flex align-items-center gap-3 text-start p-3 rounded"
                  style={{
                    background: psychResponses[psychCurrentQ] === option.text ? catInfo.bg : '#f8f9fa',
                    border: `2px solid ${psychResponses[psychCurrentQ] === option.text ? catInfo.color : '#e8e8e8'}`,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    boxShadow: psychResponses[psychCurrentQ] === option.text ? `0 2px 10px ${catInfo.color}22` : 'none'
                  }}
                  onClick={() => handlePsychSelectOption(psychCurrentQ, option.text)}
                >
                  <span style={{
                    width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 700, fontSize: 14, flexShrink: 0,
                    background: psychResponses[psychCurrentQ] === option.text ? catInfo.color : '#e0e0e0',
                    color: psychResponses[psychCurrentQ] === option.text ? 'white' : '#555',
                    transition: 'all 0.2s'
                  }}>{String.fromCharCode(65 + idx)}</span>
                  <span style={{ flex: 1, color: psychResponses[psychCurrentQ] === option.text ? catInfo.color : '#333', fontWeight: psychResponses[psychCurrentQ] === option.text ? 500 : 400, lineHeight: 1.4 }}>{option.text}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
            <button className="btn btn-outline-secondary" onClick={handlePsychPrev} disabled={psychCurrentQ === 0}>
              <FaArrowLeft className="me-1" /> Previous
            </button>
            <div className="d-flex align-items-center gap-2">
              {!isLastQuestion ? (
                <button className="btn text-white" style={{ background: 'linear-gradient(135deg, #9C27B0, #7B1FA2)' }} onClick={handlePsychNext} disabled={!isAnswered}>
                  Next <FaArrowRight className="ms-1" />
                </button>
              ) : (
                <button className="btn text-white" style={{ background: 'linear-gradient(135deg, #4CAF50, #388E3C)' }} onClick={handlePsychSubmit} disabled={!allAnswered}>
                  Submit <FaCheckCircle className="ms-1" />
                </button>
              )}
            </div>
            {isLastQuestion && !allAnswered && (
              <small style={{ color: '#FF9800', fontWeight: 500 }}>
                {psychometricQuestions.length - Object.keys(psychResponses).length} questions remaining
              </small>
            )}
          </div>

          {/* Quick Jump Grid */}
          <div style={{ background: 'white', borderRadius: 16, padding: 20, boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
            <h6 className="text-muted mb-3">Quick Navigation</h6>
            <div className="d-flex flex-wrap gap-1">
              {psychometricQuestions.map((q, idx) => (
                <button
                  key={idx}
                  className="d-flex align-items-center justify-content-center"
                  style={{
                    width: 34, height: 34, borderRadius: 8, fontSize: 11, fontWeight: 600,
                    border: idx === psychCurrentQ ? '2px solid #9C27B0' : '1px solid #e0e0e0',
                    background: psychResponses[idx] !== undefined ? PSYCH_CATEGORIES[q.category].color : 'white',
                    color: psychResponses[idx] !== undefined ? 'white' : (idx === psychCurrentQ ? '#9C27B0' : '#888'),
                    opacity: psychResponses[idx] !== undefined ? 0.8 : 1,
                    cursor: 'pointer',
                    boxShadow: idx === psychCurrentQ ? '0 0 0 2px rgba(156,39,176,0.3)' : 'none',
                    transition: 'all 0.2s'
                  }}
                  onClick={() => setPsychCurrentQ(idx)}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }


  if (showResults) {
    return (
      <div className="min-vh-100 bg-light" style={{ marginTop: '100px', padding: '20px' }}>
        <div className="container-fluid" style={{ maxWidth: '1000px' }}>
          <div className="card shadow">
            <div className="card-body">
              <div className="text-center mb-5">
                <div className="bg-success text-white rounded-circle d-flex align-items-center justify-center mx-auto mb-4" style={{ width: '80px', height: '80px' }}>
                  <i className="bi bi-check-lg fs-2"></i>
                </div>
                <h2 className="display-6 fw-bold text-dark mb-2">Test Completed Successfully!</h2>
                <p className="text-muted">Your career assessment results are ready</p>
              </div>
              
              <div className="row mb-5">
                <div className="col-md-4 mb-3">
                  <div className="bg-primary-subtle p-3 rounded text-center">
                    <div className="fs-2 fw-bold text-primary">{getAnsweredCount()}</div>
                    <div className="text-muted small">Questions Answered</div>
                  </div>
                </div>
                <div className="col-md-4 mb-3">
                  <div className="bg-success-subtle p-3 rounded text-center">
                    <div className="fs-2 fw-bold text-success">{getTotalProgressPercentage()}%</div>
                    <div className="text-muted small">Completion Rate</div>
                  </div>
                </div>
                <div className="col-md-4 mb-3">
                  <div className="bg-info-subtle p-3 rounded text-center">
                    <div className="fs-2 fw-bold text-info">{questionsData.questions.length}</div>
                    <div className="text-muted small">Total Questions</div>
                  </div>
                </div>
              </div>

              <div className="d-flex justify-content-center gap-3">
                <button
                  onClick={() => setShowResults(false)}
                  className="btn btn-secondary"
                >
                  Back to Test
                </button>
                <button
                  onClick={() => window.location.href = '/career-results'}
                  className="btn btn-primary"
                >
                  View Results
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100 bg-light" style={{ marginTop: '100px', padding: '20px' }}>
      <div className="container-fluid" style={{ maxWidth: '1200px' }}>
        {/* Header */}
        <div className="card shadow mb-4">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h1 className="display-5 fw-bold text-dark mb-2">Career Assessment Test</h1>
                <p className="text-muted">Discover your ideal career path based on your interests and skills</p>
              </div>
              <div className="d-flex gap-2">
                <button
                  onClick={handleSaveProgress}
                  className="btn btn-primary btn-sm"
                >
                  Save Progress
                </button>
                <button
                  onClick={handleReset}
                  className="btn btn-danger btn-sm"
                >
                  Reset Test
                </button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="fw-medium text-dark">
                  Category {currentCategoryIndex + 1} of {categories.length}: {currentCategory}
                </span>
                <span className="fw-medium text-dark">
                  {getCategoryProgressPercentage()}% Complete ({currentQuestions.filter(q => responses[q.id] !== undefined).length}/{currentQuestions.length} questions)
                </span>
              </div>
              <div className="progress" style={{ height: '8px' }}>
                <div
                  className="progress-bar bg-primary"
                  style={{ width: `${getCategoryProgressPercentage()}%` }}
                ></div>
              </div>
            </div>

            {/* Stats */}
            <div className="row">
              <div className="col-md-4 text-center mb-3">
                <div className="fs-2 fw-bold text-primary">{getAnsweredCount()}</div>
                <div className="text-muted small">Answered</div>
              </div>
              <div className="col-md-4 text-center mb-3">
                <div className="fs-2 fw-bold text-warning">{questionsData.questions.length - getAnsweredCount()}</div>
                <div className="text-muted small">Remaining</div>
              </div>
              <div className="col-md-4 text-center mb-3">
                <div className="fs-2 fw-bold text-success">{Math.round((getAnsweredCount() / questionsData.questions.length) * 100)}%</div>
                <div className="text-muted small">Progress</div>
              </div>
            </div>
          </div>
        </div>

        {/* Question Card */}
        <div className="card shadow">
          <div className="card-body">
            {showValidationMessage && (
              <div className="alert alert-danger mb-4" role="alert">
                Please answer all questions in this category before proceeding.
              </div>
            )}

            {/* Category Title */}
            <div className="mb-4">
              <h2 className="fs-4 fw-bold text-dark mb-2">
                {currentCategory}
              </h2>
              <p className="text-muted">
                Answer all {currentQuestions.length} questions in this category
              </p>
            </div>

            {/* Questions List */}
            <div className="mb-4">
              {currentQuestions.map((question, index) => {
                const currentResponse = responses[question.id];
                return (
                  <div key={question.id} className="mb-4 p-4 border rounded bg-light">
                    <div className="d-flex align-items-start mb-3">
                      <div className="flex-shrink-0 me-3">
                        <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-center fw-bold" style={{ width: '32px', height: '32px' }}>
                          {index + 1}
                        </div>
                      </div>
                      <div className="flex-grow-1">
                        <h3 className="fs-6 fw-semibold text-dark mb-2">
                          {question.text}
                        </h3>
                      </div>
                    </div>

                    {/* Rating Options */}
                    <div className="ms-5">
                      {ratingOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => handleResponse(question.id, option.value)}
                          className={`btn text-start p-2 mb-1 border rounded transition-all ${
                            currentResponse === option.value
                              ? 'border-primary bg-primary-subtle'
                              : 'border-secondary bg-white hover:border-primary hover:bg-light'
                          }`}
                          style={{ width: '100%', maxWidth: '400px' }}
                        >
                          <div className="d-flex align-items-center">
                            <div className={`rounded-circle border-2 d-flex align-items-center justify-center me-2 ${
                              currentResponse === option.value
                                ? 'border-primary bg-primary'
                                : 'border-secondary bg-white'
                            }`} style={{ width: '20px', height: '20px' }}>
                              {currentResponse === option.value && (
                                <div className="bg-white rounded-circle" style={{ width: '6px', height: '6px' }}></div>
                              )}
                            </div>
                            <span className={`fw-medium ${
                              currentResponse === option.value ? 'text-primary' : 'text-dark'
                            }`} style={{ fontSize: '14px' }}>
                              {option.label}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Navigation */}
            <div className="d-flex justify-content-between align-items-center">
              <button
                onClick={handlePrevious}
                disabled={currentCategoryIndex === 0}
                className={`btn ${currentCategoryIndex === 0 ? 'btn-secondary disabled' : 'btn-secondary'}`}
              >
                Previous Category
              </button>

              <div className="text-muted small">
                {getAnsweredCount()} of {questionsData.questions.length} questions answered
              </div>

              <button
                onClick={handleNext}
                disabled={isLoading || !areAllQuestionsAnswered()}
                className={`btn ${isLoading || !areAllQuestionsAnswered() ? 'btn-secondary' : 'btn-primary'}`}
              >
                {isLoading ? (
                  <span className="d-flex align-items-center">
                    <div className="spinner-border spinner-border-sm me-2" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                    Processing...
                  </span>
                ) : (
                  <span>
                    {currentCategoryIndex === categories.length - 1 ? 'Submit Test' : 'Next Category'}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Saved Progress Info */}
        {savedProgress && (
          <div className="alert alert-warning mt-4" role="alert">
            <div className="d-flex align-items-center">
              <i className="bi bi-clock-history me-2"></i>
              <span>
                Progress saved from {new Date(savedProgress.timestamp).toLocaleDateString()}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CareerTest;
