import { categoryNames, careerRecommendations } from './questionData.js';

export const calculateScores = (responses) => {
  const scores = {};
  
  // Initialize all categories with 0
  categoryNames.forEach(category => {
    scores[category] = 0;
  });

  // Calculate scores based on responses
  Object.entries(responses).forEach(([questionId, score]) => {
    const question = questions.find(q => q.id === parseInt(questionId));
    if (question) {
      scores[question.category] = (scores[question.category] || 0) + score;
    }
  });

  return scores;
};

export const getScoreColor = (score, maxScore) => {
  const percentage = (score / maxScore) * 100;
  if (percentage >= 80) return '#10b981'; // Green - Strong fit
  if (percentage >= 60) return '#3b82f6'; // Blue - Moderate fit
  if (percentage >= 40) return '#f59e0b'; // Yellow - Emerging fit
  if (percentage >= 20) return '#f97316'; // Orange - Weak fit
  return '#ef4444'; // Red - Very weak fit
};

export const getScoreLevel = (score, maxScore) => {
  const percentage = (score / maxScore) * 100;
  if (percentage >= 80) return 'Strong Fit';
  if (percentage >= 60) return 'Moderate Fit';
  if (percentage >= 40) return 'Emerging Fit';
  if (percentage >= 20) return 'Weak Fit';
  return 'Very Weak Fit';
};

export const getTop3Categories = (scores) => {
  return Object.entries(scores)
    .map(([category, score]) => ({ category, score }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
};

export const getTopCategory = (scores) => {
  const topCategories = getTop3Categories(scores);
  return topCategories[0];
};

export const validateAllQuestionsAnswered = (responses, totalQuestions) => {
  return Object.keys(responses).length === totalQuestions;
};

export const calculatePercentage = (score, maxScore) => {
  return Math.round((score / maxScore) * 100);
};

export const getChartData = (scores) => {
  return Object.entries(scores).map(([category, score]) => ({
    name: category,
    score: score,
    percentage: calculatePercentage(score, 25), // Max 5 questions per category, max score 25
    color: getScoreColor(score, 25)
  }));
};

export const getPieChartData = (scores) => {
  return Object.entries(scores)
    .filter(([, score]) => score > 0)
    .map(([category, score]) => ({
      name: category,
      value: score,
      color: getScoreColor(score, 25)
    }));
};

export const generateCareerReport = (scores, studentInfo) => {
  const topCategory = getTopCategory(scores);
  const top3Categories = getTop3Categories(scores);
  
  return {
    studentInfo,
    topCategory: topCategory.category,
    topScore: topCategory.score,
    top3Categories,
    recommendations: top3Categories.map(cat => ({
      category: cat.category,
      score: cat.score,
      level: getScoreLevel(cat.score, 25),
      ...careerRecommendations[cat.category]
    })),
    analysis: generateAnalysis(scores),
    timestamp: new Date().toISOString()
  };
};

export const generateAnalysis = (scores) => {
  const totalScore = Object.values(scores).reduce((sum, score) => sum + score, 0);
  const maxPossibleScore = categoryNames.length * 25;
  const overallPercentage = calculatePercentage(totalScore, maxPossibleScore);
  
  return {
    overallScore: totalScore,
    overallPercentage,
    totalQuestionsAnswered: Object.values(scores).filter(score => score > 0).length,
    strengths: getTop3Categories(scores).map(cat => cat.category),
    developmentAreas: Object.entries(scores)
      .filter(([, score]) => score < 15)
      .map(([category]) => category)
      .slice(0, 3)
  };
};

// Import questions for scoring logic
const questions = [
  {
    id: 1,
    text: "I am disciplined and physically fit.",
    category: "Sports & Physical Education"
  },
  {
    id: 2,
    text: "I am skilled in writing, editing, or reporting.",
    category: "Writing & Communication"
  },
  {
    id: 3,
    text: "I am interested in farming, food security, and rural livelihoods.",
    category: "Agriculture & Rural Development"
  },
  {
    id: 4,
    text: "I am passionate about Indian traditions and heritage.",
    category: "Artist & Performing Arts"
  },
  {
    id: 5,
    text: "I am skilled in mathematics and logic.",
    category: "Tech Expert (IT & Digital)"
  },
  {
    id: 6,
    text: "I am empathetic and compassionate.",
    category: "Healthcare & Medicine"
  },
  {
    id: 7,
    text: "I am motivated by patriotism and national service.",
    category: "Defence & Armed Forces"
  },
  {
    id: 8,
    text: "I am curious about climate change solutions.",
    category: "Environmental & Sustainability Careers"
  },
  {
    id: 9,
    text: "I am skilled in report writing and communication.",
    category: "Writing & Communication"
  },
  {
    id: 10,
    text: "I am resilient in competition.",
    category: "Sports & Physical Education"
  },
  {
    id: 11,
    text: "I am interested in psychology and studying people.",
    category: "Social Work & Community Development"
  },
  {
    id: 12,
    text: "I am interested in banking and investment.",
    category: "Finance & Banking"
  },
  {
    id: 13,
    text: "I am motivated by innovation.",
    category: "Entrepreneurship & Startups"
  },
  {
    id: 14,
    text: "I am skilled at leadership and team-building.",
    category: "Business & Management"
  },
  {
    id: 15,
    text: "I am interested in hospitality and tourism.",
    category: "Hospitality & Tourism"
  },
  {
    id: 16,
    text: "I am patient with learners.",
    category: "Education & Teaching"
  },
  {
    id: 17,
    text: "I am interested in justice and social issues.",
    category: "Law & Legal Services"
  },
  {
    id: 18,
    text: "I am creative in problem-solving.",
    category: "Research & Innovation"
  },
  {
    id: 19,
    text: "I am motivated to improve rural infrastructure.",
    category: "Engineering & Technology"
  },
  {
    id: 20,
    text: "I am confident in public speaking.",
    category: "Marketing & Media"
  },
  {
    id: 21,
    text: "I am interested in biology and human anatomy.",
    category: "Healthcare & Medicine"
  },
  {
    id: 22,
    text: "I am passionate about sports and fitness.",
    category: "Sports & Physical Education"
  },
  {
    id: 23,
    text: "I am skilled in design.",
    category: "Artist & Performing Arts"
  },
  {
    id: 24,
    text: "I am motivated by economic growth.",
    category: "Finance & Banking"
  },
  {
    id: 25,
    text: "I am resilient in facing risks and challenges.",
    category: "Entrepreneurship & Startups"
  },
  {
    id: 26,
    text: "I am dedicated to knowledge sharing.",
    category: "Education & Teaching"
  },
  {
    id: 27,
    text: "I am interested in serving the nation through administration.",
    category: "Civil Services & Governance"
  },
  {
    id: 28,
    text: "I am skilled in communication and motivation.",
    category: "Marketing & Media"
  },
  {
    id: 29,
    text: "I am interested in promoting cultural diversity.",
    category: "Artist & Performing Arts"
  },
  {
    id: 30,
    text: "I am good at analyzing numbers.",
    category: "Finance & Banking"
  },
  {
    id: 31,
    text: "I am interested in research.",
    category: "Research & Innovation"
  },
  {
    id: 32,
    text: "I am skilled at diagnosing problems.",
    category: "Healthcare & Medicine"
  },
  {
    id: 33,
    text: "I am interested in marketing fields.",
    category: "Marketing & Media"
  },
  {
    id: 34,
    text: "I am curious about sustainable farming practices.",
    category: "Agriculture & Rural Development"
  },
  {
    id: 35,
    text: "I am skilled at troubleshooting technology.",
    category: "Tech Expert (IT & Digital)"
  },
  {
    id: 36,
    text: "I want to preserve India's art and history.",
    category: "Artist & Performing Arts"
  },
  {
    id: 37,
    text: "I am motivated by cultural exchange.",
    category: "Hospitality & Tourism"
  },
  {
    id: 38,
    text: "I am interested in building and designing systems.",
    category: "Engineering & Technology"
  },
  {
    id: 39,
    text: "I am patient with detailed research.",
    category: "Research & Innovation"
  },
  {
    id: 40,
    text: "I am skilled in motivating students.",
    category: "Education & Teaching"
  },
  {
    id: 41,
    text: "I am interested in public health and community service.",
    category: "Healthcare & Medicine"
  },
  {
    id: 42,
    text: "I am interested in management roles.",
    category: "Business & Management"
  },
  {
    id: 43,
    text: "I am passionate about protecting the environment.",
    category: "Environmental & Sustainability Careers"
  },
  {
    id: 44,
    text: "I am skilled in teamwork and leadership.",
    category: "Business & Management"
  },
  {
    id: 45,
    text: "I am dedicated to service over profit.",
    category: "Social Work & Community Development"
  },
  {
    id: 46,
    text: "I am interested in financial planning.",
    category: "Finance & Banking"
  },
  {
    id: 47,
    text: "I am curious about new subjects.",
    category: "Research & Innovation"
  },
  {
    id: 48,
    text: "I am skilled in organizing events.",
    category: "Hospitality & Tourism"
  },
  {
    id: 49,
    text: "I am resilient in facing challenges.",
    category: "Entrepreneurship & Startups"
  },
  {
    id: 50,
    text: "I am interested in law and governance.",
    category: "Law & Legal Services"
  },
  {
    id: 51,
    text: "I am skilled in analyzing policies.",
    category: "Civil Services & Governance"
  },
  {
    id: 52,
    text: "I am interested in renewable energy.",
    category: "Environmental & Sustainability Careers"
  },
  {
    id: 53,
    text: "I am skilled in editing and reporting.",
    category: "Writing & Communication"
  },
  {
    id: 54,
    text: "I am disciplined in money management.",
    category: "Finance & Banking"
  },
  {
    id: 55,
    text: "I am interested in cultural organizations.",
    category: "Artist & Performing Arts"
  },
  {
    id: 56,
    text: "I am skilled in reasoning and debating.",
    category: "Law & Legal Services"
  },
  {
    id: 57,
    text: "I am motivated by social justice and policy-making.",
    category: "Civil Services & Governance"
  },
  {
    id: 58,
    text: "I am skilled in analyzing numbers.",
    category: "Tech Expert (IT & Digital)"
  },
  {
    id: 59,
    text: "I am interested in promoting India's heritage.",
    category: "Artist & Performing Arts"
  },
  {
    id: 60,
    text: "I am skilled in motivating communities.",
    category: "Social Work & Community Development"
  },
  {
    id: 61,
    text: "I am interested in competitive exams.",
    category: "Civil Services & Governance"
  },
  {
    id: 62,
    text: "I am passionate about innovation.",
    category: "Research & Innovation"
  },
  {
    id: 63,
    text: "I am skilled in analyzing complex documents.",
    category: "Law & Legal Services"
  },
  {
    id: 64,
    text: "I am interested in solving social issues.",
    category: "Social Work & Community Development"
  },
  {
    id: 65,
    text: "I am skilled in motivating athletes.",
    category: "Sports & Physical Education"
  },
  {
    id: 66,
    text: "I am interested in museums and archives.",
    category: "Artist & Performing Arts"
  },
  {
    id: 67,
    text: "I am skilled in preparing reports.",
    category: "Writing & Communication"
  },
  {
    id: 68,
    text: "I am interested in tourism development.",
    category: "Hospitality & Tourism"
  },
  {
    id: 69,
    text: "I am skilled in analyzing governance structures.",
    category: "Civil Services & Governance"
  },
  {
    id: 70,
    text: "I am motivated by teamwork in sports.",
    category: "Sports & Physical Education"
  },
  {
    id: 71,
    text: "I am skilled in analyzing familiar subjects.",
    category: "Research & Innovation"
  },
  {
    id: 72,
    text: "I am interested in cultural preservation.",
    category: "Artist & Performing Arts"
  },
  {
    id: 73,
    text: "I am skilled in motivating rural communities.",
    category: "Agriculture & Rural Development"
  },
  {
    id: 74,
    text: "I am interested in innovation in infrastructure.",
    category: "Engineering & Technology"
  },
  {
    id: 75,
    text: "I am interested in innovation in infrastructure.",
    category: "Engineering & Technology"
  },
  {
    id: 76,
    text: "I am skilled in motivating rural communities.",
    category: "Agriculture & Rural Development"
  },
  {
    id: 77,
    text: "I am interested in tourism development.",
    category: "Hospitality & Tourism"
  },
  {
    id: 78,
    text: "I am resilient in competition.",
    category: "Sports & Physical Education"
  },
  {
    id: 79,
    text: "I am skilled in preparing reports.",
    category: "Writing & Communication"
  },
  {
    id: 80,
    text: "I am interested in cultural preservation.",
    category: "Artist & Performing Arts"
  },
  {
    id: 81,
    text: "I am disciplined in money management.",
    category: "Finance & Banking"
  },
  {
    id: 82,
    text: "I am skilled in analyzing governance structures.",
    category: "Civil Services & Governance"
  },
  {
    id: 83,
    text: "I am motivated by teamwork in sports.",
    category: "Sports & Physical Education"
  },
  {
    id: 84,
    text: "I am skilled in motivating athletes.",
    category: "Sports & Physical Education"
  },
  {
    id: 85,
    text: "I am interested in museums and archives.",
    category: "Artist & Performing Arts"
  },
  {
    id: 86,
    text: "I am skilled in reasoning and debating.",
    category: "Law & Legal Services"
  },
  {
    id: 87,
    text: "I am motivated by social justice and policy-making.",
    category: "Civil Services & Governance"
  },
  {
    id: 88,
    text: "I am skilled in analyzing complex documents.",
    category: "Law & Legal Services"
  },
  {
    id: 89,
    text: "I am interested in solving social issues.",
    category: "Social Work & Community Development"
  },
  {
    id: 90,
    text: "I am interested in competitive exams.",
    category: "Civil Services & Governance"
  },
  {
    id: 91,
    text: "I am passionate about innovation.",
    category: "Research & Innovation"
  },
  {
    id: 92,
    text: "I am skilled in motivating communities.",
    category: "Social Work & Community Development"
  },
  {
    id: 93,
    text: "I am interested in promoting India's heritage.",
    category: "Artist & Performing Arts"
  },
  {
    id: 94,
    text: "I am skilled in analyzing familiar subjects.",
    category: "Research & Innovation"
  },
  {
    id: 95,
    text: "I am interested in renewable energy.",
    category: "Environmental & Sustainability Careers"
  },
  {
    id: 96,
    text: "I am resilient in facing risks and challenges.",
    category: "Entrepreneurship & Startups"
  },
  {
    id: 97,
    text: "I am skilled in organizing events.",
    category: "Hospitality & Tourism"
  },
  {
    id: 98,
    text: "I am interested in law and governance.",
    category: "Law & Legal Services"
  },
  {
    id: 99,
    text: "I am skilled in analyzing familiar subjects.",
    category: "Research & Innovation"
  }
];
