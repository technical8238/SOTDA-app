import { careerRecommendations } from './questionData.js';

// Category weights for intelligent scoring
const CATEGORY_WEIGHTS = {
  "Artist & Performing Arts": 1.0,
  "Business & Management": 1.0,
  "Marketing & Media": 1.0,
  "Tech Expert (IT & Digital)": 1.2,
  "Research & Innovation": 1.1,
  "Education & Teaching": 1.0,
  "Writing & Communication": 1.0,
  "Healthcare & Medicine": 1.1,
  "Law & Legal Services": 1.0,
  "Entrepreneurship & Startups": 1.1,
  "Engineering & Technology": 1.1,
  "Social Work & Community Development": 1.0,
  "Civil Services & Governance": 1.1,
  "Defence & Armed Forces": 1.0,
  "Agriculture & Rural Development": 1.0,
  "Finance & Banking": 1.1,
  "Environmental & Sustainability Careers": 1.0,
  "Hospitality & Tourism": 1.0,
  "Sports & Physical Education": 1.0
};

// Calculate weighted scores for each category
export const calculateWeightedScores = (responses, questions) => {
  const categoryScores = {};
  const categoryCounts = {};

  // Group responses by category
  questions.forEach(question => {
    const category = question.category;
    const response = responses[question.id];

    if (!categoryScores[category]) {
      categoryScores[category] = 0;
      categoryCounts[category] = 0;
    }

    if (response !== undefined) {
      categoryScores[category] += response;
      categoryCounts[category]++;
    }
  });

  // Calculate weighted average scores
  const weightedScores = {};
  Object.keys(categoryScores).forEach(category => {
    const rawScore = categoryScores[category] / categoryCounts[category];
    const weight = CATEGORY_WEIGHTS[category] || 1.0;
    weightedScores[category] = Math.round(rawScore * weight);
  });

  return weightedScores;
};

// Get top 3 categories based on weighted scores
export const getTopCategories = (weightedScores) => {
  return Object.entries(weightedScores)
    .map(([category, score]) => ({ category, score }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
};

// Generate intelligent career recommendations based on weighted scores
export const generateCareerRecommendations = (weightedScores) => {
  const topCategories = getTopCategories(weightedScores);
  const recommendations = [];

  topCategories.forEach(({ category, score }) => {
    const categoryData = careerRecommendations[category];
    if (categoryData) {
      recommendations.push({
        category,
        score,
        matchPercentage: Math.round((score / 5) * 100),
        futureGoals: categoryData.futureGoals,
        careers: categoryData.careers,
        colleges: categoryData.colleges,
        skills: categoryData.skills,
        confidence: score >= 4 ? 'High' : score >= 3 ? 'Medium' : 'Low'
      });
    }
  });

  return recommendations;
};

// Calculate skill analysis (strengths and weaknesses)
export const analyzeSkills = (weightedScores) => {
  const scores = Object.values(weightedScores);
  const avgScore = scores.reduce((acc, val) => acc + val, 0) / scores.length;

  const strengths = [];
  const weaknesses = [];
  const average = [];

  Object.entries(weightedScores).forEach(([category, score]) => {
    if (score >= avgScore + 0.5) {
      strengths.push({ category, score, level: score >= 4.5 ? 'Excellent' : 'Strong' });
    } else if (score <= avgScore - 0.5) {
      weaknesses.push({ category, score, level: score <= 2.5 ? 'Needs Improvement' : 'Developing' });
    } else {
      average.push({ category, score, level: 'Average' });
    }
  });

  return {
    strengths: strengths.sort((a, b) => b.score - a.score).slice(0, 5),
    weaknesses: weaknesses.sort((a, b) => a.score - b.score).slice(0, 5),
    average: average.sort((a, b) => b.score - a.score).slice(0, 5),
    overallAverage: Math.round(avgScore * 20) // Convert to percentage
  };
};

// Generate comprehensive test result
export const generateTestResult = (responses, questions) => {
  const weightedScores = calculateWeightedScores(responses, questions);
  const topCategories = getTopCategories(weightedScores);
  const careerRecs = generateCareerRecommendations(weightedScores);
  const skillAnalysis = analyzeSkills(weightedScores);

  // Calculate overall score
  const totalScore = Object.values(weightedScores).reduce((acc, val) => acc + val, 0);
  const maxPossibleScore = Object.keys(weightedScores).length * 5;
  const overallPercentage = Math.round((totalScore / maxPossibleScore) * 100);

  // Determine performance level
  let performanceLevel;
  if (overallPercentage >= 85) performanceLevel = 'Excellent';
  else if (overallPercentage >= 70) performanceLevel = 'Good';
  else if (overallPercentage >= 50) performanceLevel = 'Average';
  else performanceLevel = 'Needs Improvement';

  return {
    scores: weightedScores,
    top3Categories: topCategories,
    careerRecommendations: careerRecs,
    skillAnalysis,
    overallPercentage,
    performanceLevel,
    totalQuestions: questions.length,
    answeredQuestions: Object.keys(responses).length
  };
};

// Validate all questions are answered
export const validateAllQuestionsAnswered = (responses, totalQuestions) => {
  return Object.keys(responses).length === totalQuestions;
};

// Get category-wise progress
export const getCategoryProgress = (responses, questions, category) => {
  const categoryQuestions = questions.filter(q => q.category === category);
  const answeredInCategory = categoryQuestions.filter(q => responses[q.id] !== undefined).length;
  return {
    answered: answeredInCategory,
    total: categoryQuestions.length,
    percentage: Math.round((answeredInCategory / categoryQuestions.length) * 100)
  };
};

// Export for use in components
export default {
  calculateWeightedScores,
  getTopCategories,
  generateCareerRecommendations,
  analyzeSkills,
  generateTestResult,
  validateAllQuestionsAnswered,
  getCategoryProgress
};
