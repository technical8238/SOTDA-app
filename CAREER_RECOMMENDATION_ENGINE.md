# Career Recommendation Engine Documentation

## Overview
The Career Recommendation Engine is an intelligent scoring system that calculates weighted scores for career categories based on user responses to assessment questions.

## File Location
`src/utils/careerRecommendationEngine.js`

## Key Features

### 1. Weighted Scoring System
- Categories have different weights based on market demand and importance
- Example weights:
  - Tech Expert (IT & Digital): 1.2
  - Healthcare & Medicine: 1.1
  - Research & Innovation: 1.1
  - Most other categories: 1.0

### 2. Intelligent Career Recommendations
- Calculates match percentage for each category
- Provides confidence levels (High/Medium/Low)
- Generates top 3 career recommendations

### 3. Skill Analysis
- Identifies strengths (scores above average + 0.5)
- Identifies weaknesses (scores below average - 0.5)
- Provides overall skill average
- Categorizes skills as Excellent, Strong, Average, Developing, or Needs Improvement

## API Reference

### `calculateWeightedScores(responses, questions)`
Calculates weighted scores for each category based on user responses.

**Parameters:**
- `responses` (Object): User's responses to questions {questionId: rating}
- `questions` (Array): Array of question objects

**Returns:**
- Object with category names as keys and weighted scores as values

### `getTopCategories(weightedScores)`
Gets the top 3 categories based on weighted scores.

**Parameters:**
- `weightedScores` (Object): Weighted scores for each category

**Returns:**
- Array of objects with category and score, sorted by score (descending)

### `generateCareerRecommendations(weightedScores)`
Generates intelligent career recommendations based on weighted scores.

**Parameters:**
- `weightedScores` (Object): Weighted scores for each category

**Returns:**
- Array of recommendation objects with:
  - category (String)
  - score (Number)
  - matchPercentage (Number)
  - futureGoals (String)
  - careers (Array)
  - colleges (Array)
  - skills (Array)
  - confidence (String)

### `analyzeSkills(weightedScores)`
Analyzes skills to identify strengths, weaknesses, and average performance.

**Parameters:**
- `weightedScores` (Object): Weighted scores for each category

**Returns:**
- Object with:
  - strengths (Array)
  - weaknesses (Array)
  - average (Array)
  - overallAverage (Number)

### `generateTestResult(responses, questions)`
Generates comprehensive test result with all analysis.

**Parameters:**
- `responses` (Object): User's responses to questions
- `questions` (Array): Array of question objects

**Returns:**
- Complete test result object with:
  - scores (Object)
  - top3Categories (Array)
  - careerRecommendations (Array)
  - skillAnalysis (Object)
  - overallPercentage (Number)
  - performanceLevel (String)
  - totalQuestions (Number)
  - answeredQuestions (Number)

### `validateAllQuestionsAnswered(responses, totalQuestions)`
Validates if all questions have been answered.

**Parameters:**
- `responses` (Object): User's responses
- `totalQuestions` (Number): Total number of questions

**Returns:**
- Boolean indicating if all questions are answered

### `getCategoryProgress(responses, questions, category)`
Gets progress for a specific category.

**Parameters:**
- `responses` (Object): User's responses
- `questions` (Array): Array of question objects
- `category` (String): Category name

**Returns:**
- Object with answered count, total count, and percentage

## Data Structure

### Test Result Object
```javascript
{
  scores: {
    "Category Name": weightedScore,
    ...
  },
  top3Categories: [
    { category: "Category Name", score: number },
    ...
  ],
  careerRecommendations: [
    {
      category: "Category Name",
      score: number,
      matchPercentage: number,
      futureGoals: "string",
      careers: ["array", "of", "careers"],
      colleges: ["array", "of", "colleges"],
      skills: ["array", "of", "skills"],
      confidence: "High|Medium|Low"
    },
    ...
  ],
  skillAnalysis: {
    strengths: [
      { category: "Category Name", score: number, level: "Excellent|Strong" },
      ...
    ],
    weaknesses: [
      { category: "Category Name", score: number, level: "Needs Improvement|Developing" },
      ...
    ],
    average: [
      { category: "Category Name", score: number, level: "Average" },
      ...
    ],
    overallAverage: number
  },
  overallPercentage: number,
  performanceLevel: "Excellent|Good|Average|Needs Improvement",
  totalQuestions: number,
  answeredQuestions: number
}
```

## Usage Example

```javascript
import { generateTestResult } from './utils/careerRecommendationEngine.js';

// After collecting user responses
const testResult = generateTestResult(responses, questions);

// Use the result in components
<ResultSummary testResult={testResult} />
<SkillAnalysis testResult={testResult} />
<CareerRecommendations testResult={testResult} />
```

## Integration with Components

The following components have been updated to work with the new recommendation engine:

1. **CareerTest.jsx** - Uses `generateTestResult` to calculate results
2. **ResultSummary.jsx** - Displays overall percentage, performance level, and category-wise performance
3. **SkillAnalysis.jsx** - Shows strengths, weaknesses, and average skills
4. **CareerRecommendations.jsx** - Displays career recommendations with match percentages
5. **FullReport.jsx** - Integrates all components for comprehensive report

## Category Weights

| Category | Weight | Reason |
|----------|--------|--------|
| Tech Expert (IT & Digital) | 1.2 | High market demand |
| Healthcare & Medicine | 1.1 | Essential services |
| Research & Innovation | 1.1 | Critical for development |
| Entrepreneurship & Startups | 1.1 | Economic growth driver |
| Engineering & Technology | 1.1 | Infrastructure development |
| Civil Services & Governance | 1.1 | Public administration |
| Finance & Banking | 1.1 | Economic backbone |
| All other categories | 1.0 | Standard weight |

## Performance Levels

- **Excellent**: 85% and above
- **Good**: 70% - 84%
- **Average**: 50% - 69%
- **Needs Improvement**: Below 50%

## Confidence Levels

- **High**: Score >= 4.0
- **Medium**: Score >= 3.0
- **Low**: Score < 3.0

## Notes

- The engine uses the existing `questionData.js` career recommendations for detailed career information
- Weighted scoring ensures categories with higher market importance get appropriate consideration
- Skill analysis helps users understand their strengths and areas for development
- All calculations are performed client-side for fast response times
