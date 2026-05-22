import React, { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import psychometricQuestions from '../data/psychometricQuestions.json';
import {
  FaBrain, FaClock, FaCheckCircle, FaArrowRight, FaArrowLeft,
  FaChartBar, FaUser, FaLightbulb, FaPuzzlePiece, FaTrophy,
  FaRedo, FaHome
} from 'react-icons/fa';
import './PsychometricTest.css';

const CATEGORIES = {
  personality: { label: 'Personality', icon: FaUser, color: '#2196F3', bg: '#E3F2FD' },
  aptitude: { label: 'Aptitude', icon: FaPuzzlePiece, color: '#4CAF50', bg: '#E8F5E9' },
  interest: { label: 'Interest', icon: FaLightbulb, color: '#FF9800', bg: '#FFF3E0' },
  decision: { label: 'Decision Making', icon: FaChartBar, color: '#9C27B0', bg: '#F3E5F5' }
};

const PsychometricTest = () => {
  const navigate = useNavigate();
  const [phase, setPhase] = useState('intro'); // intro | test | results
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState({});
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [timerActive, setTimerActive] = useState(false);

  const questions = useMemo(() => psychometricQuestions, []);

  const categoryStats = useMemo(() => {
    const stats = {};
    Object.keys(CATEGORIES).forEach(cat => {
      stats[cat] = { total: 0, answered: 0, score: 0, maxScore: 0 };
    });
    questions.forEach((q, idx) => {
      stats[q.category].total++;
      stats[q.category].maxScore += 4;
      if (responses[idx] !== undefined) {
        stats[q.category].answered++;
        const selectedOption = q.options.find(o => o.text === responses[idx]);
        if (selectedOption) stats[q.category].score += selectedOption.score;
      }
    });
    return stats;
  }, [questions, responses]);

  const overallProgress = useMemo(() => {
    return Math.round((Object.keys(responses).length / questions.length) * 100);
  }, [responses, questions.length]);

  const handleStartTest = () => {
    setPhase('test');
    setTimerActive(true);
    setTimeElapsed(0);
    setCurrentQuestion(0);
  };

  const handleSelectOption = (questionIdx, optionText) => {
    setResponses(prev => ({ ...prev, [questionIdx]: optionText }));
  };

  const handleNext = useCallback(() => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    }
  }, [currentQuestion, questions.length]);

  const handlePrev = useCallback(() => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  }, [currentQuestion]);

  const handleSubmit = () => {
    setTimerActive(false);
    setPhase('results');
  };

  const handleRetake = () => {
    setResponses({});
    setCurrentQuestion(0);
    setTimeElapsed(0);
    setPhase('intro');
  };

  // Timer effect
  React.useEffect(() => {
    let interval;
    if (timerActive) {
      interval = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerActive]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const getCategoryPercentage = (cat) => {
    const stat = categoryStats[cat];
    return stat.maxScore > 0 ? Math.round((stat.score / stat.maxScore) * 100) : 0;
  };

  const getCategoryLevel = (percentage) => {
    if (percentage >= 80) return { label: 'Excellent', color: '#4CAF50' };
    if (percentage >= 60) return { label: 'Good', color: '#2196F3' };
    if (percentage >= 40) return { label: 'Average', color: '#FF9800' };
    return { label: 'Needs Improvement', color: '#F44336' };
  };

  const getOverallScore = () => {
    let totalScore = 0, maxScore = 0;
    Object.values(categoryStats).forEach(s => {
      totalScore += s.score;
      maxScore += s.maxScore;
    });
    return maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;
  };

  const getPersonalityType = () => {
    const scores = Object.entries(CATEGORIES).map(([cat]) => ({
      category: cat,
      percentage: getCategoryPercentage(cat)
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

  // INTRO PHASE
  if (phase === 'intro') {
    return (
      <div className="psychometric-intro">
        <div className="container">
          <div className="intro-card">
            <div className="intro-header">
              <div className="intro-icon-wrapper">
                <FaBrain className="intro-icon" />
              </div>
              <h1>Psychometric Assessment</h1>
              <p className="intro-subtitle">Discover your personality, aptitude, interests, and decision-making style</p>
            </div>

            <div className="intro-details">
              <div className="detail-item">
                <FaClock />
                <div>
                  <span className="detail-value">20-30 min</span>
                  <span className="detail-label">Estimated Time</span>
                </div>
              </div>
              <div className="detail-item">
                <FaCheckCircle />
                <div>
                  <span className="detail-value">100 Questions</span>
                  <span className="detail-label">4 Categories</span>
                </div>
              </div>
              <div className="detail-item">
                <FaTrophy />
                <div>
                  <span className="detail-value">Detailed Report</span>
                  <span className="detail-label">Instant Results</span>
                </div>
              </div>
            </div>

            <div className="intro-categories">
              {Object.entries(CATEGORIES).map(([key, cat]) => {
                const IconComp = cat.icon;
                return (
                  <div key={key} className="intro-category" style={{ '--cat-color': cat.color, '--cat-bg': cat.bg }}>
                    <IconComp className="cat-icon" />
                    <h4>{cat.label}</h4>
                    <span>25 Questions</span>
                  </div>
                );
              })}
            </div>

            <div className="intro-instructions">
              <h3>Instructions</h3>
              <ul>
                <li>Answer honestly — there are no right or wrong answers for personality and interest questions.</li>
                <li>For aptitude questions, try to select the most accurate answer.</li>
                <li>You can navigate back and forth between questions.</li>
                <li>Your progress is saved automatically as you go.</li>
                <li>Take your time and read each question carefully.</li>
              </ul>
            </div>

            <button className="start-btn" onClick={handleStartTest}>
              Start Assessment <FaArrowRight />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // RESULTS PHASE
  if (phase === 'results') {
    const overallScore = getOverallScore();
    const personalityType = getPersonalityType();
    const overallLevel = getCategoryLevel(overallScore);

    return (
      <div className="psychometric-results">
        <div className="container">
          <div className="results-card">
            <div className="results-header">
              <FaTrophy className="results-trophy" />
              <h1>Assessment Complete!</h1>
              <p>Here's your comprehensive psychometric profile</p>
            </div>

            <div className="overall-score-section">
              <div className="overall-circle">
                <svg viewBox="0 0 36 36">
                  <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none" stroke="#e0e0e0" strokeWidth="3" />
                  <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none" stroke={overallLevel.color} strokeWidth="3"
                    strokeDasharray={`${overallScore}, 100`} />
                </svg>
                <div className="overall-text">
                  <span className="overall-percentage">{overallScore}%</span>
                  <span className="overall-label">Overall Score</span>
                </div>
              </div>
              <div className="personality-type">
                <h3>{personalityType.type}</h3>
                <p>{personalityType.desc}</p>
                <span className="time-taken">Time taken: {formatTime(timeElapsed)}</span>
              </div>
            </div>

            <div className="category-results">
              {Object.entries(CATEGORIES).map(([key, cat]) => {
                const percentage = getCategoryPercentage(key);
                const level = getCategoryLevel(percentage);
                const stat = categoryStats[key];
                const IconComp = cat.icon;
                return (
                  <div key={key} className="category-result-card" style={{ '--cat-color': cat.color }}>
                    <div className="cat-result-header">
                      <div className="cat-result-icon" style={{ background: cat.bg }}>
                        <IconComp style={{ color: cat.color }} />
                      </div>
                      <div>
                        <h4>{cat.label}</h4>
                        <span className="cat-answered">{stat.answered}/{stat.total} answered</span>
                      </div>
                      <div className="cat-result-score" style={{ color: level.color }}>
                        {percentage}%
                      </div>
                    </div>
                    <div className="cat-progress-bar">
                      <div className="cat-progress-fill" style={{ width: `${percentage}%`, background: cat.color }}></div>
                    </div>
                    <div className="cat-level" style={{ color: level.color }}>
                      {level.label}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="results-actions">
              <button className="retake-btn" onClick={handleRetake}>
                <FaRedo /> Retake Test
              </button>
              <button className="home-btn" onClick={() => navigate('/')}>
                <FaHome /> Go Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // TEST PHASE
  const question = questions[currentQuestion];
  const catInfo = CATEGORIES[question.category];
  const CatIcon = catInfo.icon;
  const isAnswered = responses[currentQuestion] !== undefined;
  const isLastQuestion = currentQuestion === questions.length - 1;
  const allAnswered = Object.keys(responses).length === questions.length;

  return (
    <div className="psychometric-test">
      <div className="container">
        {/* Top Bar */}
        <div className="test-topbar">
          <div className="topbar-left">
            <div className="category-badge" style={{ background: catInfo.bg, color: catInfo.color }}>
              <CatIcon /> {catInfo.label}
            </div>
            <span className="question-counter">
              Question {currentQuestion + 1} of {questions.length}
            </span>
          </div>
          <div className="topbar-right">
            <div className="timer">
              <FaClock /> {formatTime(timeElapsed)}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="test-progress">
          <div className="progress-bar-track">
            <div className="progress-bar-fill" style={{ width: `${overallProgress}%` }}></div>
          </div>
          <span className="progress-text">{overallProgress}% Complete</span>
        </div>

        {/* Category Progress */}
        <div className="category-progress-row">
          {Object.entries(CATEGORIES).map(([key, cat]) => {
            const stat = categoryStats[key];
            const IconComp = cat.icon;
            return (
              <div key={key} className="cat-progress-item" style={{ '--cat-color': cat.color }}>
                <IconComp className="cat-prog-icon" />
                <span className="cat-prog-count">{stat.answered}/{stat.total}</span>
              </div>
            );
          })}
        </div>

        {/* Question Card */}
        <div className="question-card">
          <div className="question-header">
            <span className="question-id">Q{question.id}</span>
            <span className="question-category-tag" style={{ background: catInfo.bg, color: catInfo.color }}>
              {catInfo.label}
            </span>
          </div>
          <h2 className="question-text">{question.question}</h2>

          <div className="options-grid">
            {question.options.map((option, idx) => (
              <button
                key={idx}
                className={`option-btn ${responses[currentQuestion] === option.text ? 'selected' : ''}`}
                onClick={() => handleSelectOption(currentQuestion, option.text)}
                style={{
                  '--opt-color': catInfo.color,
                  '--opt-bg': catInfo.bg
                }}
              >
                <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
                <span className="option-text">{option.text}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="test-navigation">
          <button
            className="nav-btn prev-btn"
            onClick={handlePrev}
            disabled={currentQuestion === 0}
          >
            <FaArrowLeft /> Previous
          </button>

          <div className="nav-center">
            {!isLastQuestion ? (
              <button className="nav-btn next-btn" onClick={handleNext} disabled={!isAnswered}>
                Next <FaArrowRight />
              </button>
            ) : (
              <button
                className="nav-btn submit-btn"
                onClick={handleSubmit}
                disabled={!allAnswered}
              >
                Submit Test <FaCheckCircle />
              </button>
            )}
          </div>

          {isLastQuestion && !allAnswered && (
            <span className="unanswered-note">
              {questions.length - Object.keys(responses).length} questions remaining
            </span>
          )}
        </div>

        {/* Quick Jump Grid */}
        <div className="quick-jump-section">
          <h4>Quick Navigation</h4>
          <div className="quick-jump-grid">
            {questions.map((q, idx) => (
              <button
                key={idx}
                className={`jump-btn ${idx === currentQuestion ? 'current' : ''} ${responses[idx] !== undefined ? 'answered' : ''}`}
                onClick={() => setCurrentQuestion(idx)}
                style={{ '--cat-color': CATEGORIES[q.category].color }}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PsychometricTest;
