import React, { useState } from 'react';
import { getScoreColor, getScoreLevel, getChartData, getPieChartData } from '../utils/scoringLogic.js';
import { careerRecommendations } from '../utils/questionData.js';
import Graph from './Graph.jsx';

const ResultPage = ({ results, studentInfo }) => {
  const [showDetails, setShowDetails] = useState(false);
  const [selectedCareer, setSelectedCareer] = useState(null);

  if (!results) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">No Results Available</h2>
            <p className="text-gray-600 mb-6">Please complete the career assessment test first.</p>
            <button
              onClick={() => window.location.href = '/career-test'}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Take Test
            </button>
          </div>
        </div>
      </div>
    );
  }

  const { scores, top3Categories } = results;
  const topCategory = top3Categories[0];
  const chartData = getChartData(scores);
  const pieChartData = getPieChartData(scores);

  const handleDownloadPDF = () => {
    // Simulate PDF download
    alert('PDF download feature would be implemented here. This would generate a comprehensive career report PDF.');
  };

  const handleShareResults = () => {
    // Simulate sharing functionality
    alert('Share feature would be implemented here. This would allow sharing results via email or social media.');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Your Career Assessment Results</h1>
              <p className="text-gray-600">
                Based on your responses, here's your personalized career analysis
              </p>
              {studentInfo && (
                <div className="mt-2 text-sm text-gray-500">
                  Student: {studentInfo.name} | Test completed: {new Date(results.completedAt).toLocaleDateString()}
                </div>
              )}
            </div>
            <div className="flex space-x-3">
              <button
                onClick={handleShareResults}
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                Share Results
              </button>
              <button
                onClick={handleDownloadPDF}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Download PDF
              </button>
            </div>
          </div>
        </div>

        {/* Top Career Match */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="text-center mb-8">
            <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Your Best Career Match</h2>
            <div className="text-3xl font-bold text-blue-600 mb-2">{topCategory.category}</div>
            <div className="text-lg text-gray-600">Score: {topCategory.score}/25 ({getScoreLevel(topCategory.score, 25)})</div>
          </div>

          <div className="bg-blue-50 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-blue-800 mb-3">Career Description</h3>
            <p className="text-blue-700 mb-4">
              {careerRecommendations[topCategory.category]?.futureGoals || 
               "This career path aligns well with your interests and skills. Consider exploring this field further."}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-blue-800 mb-2">Top Career Options</h4>
                <ul className="space-y-1">
                  {careerRecommendations[topCategory.category]?.careers?.slice(0, 3).map((career, index) => (
                    <li key={index} className="text-blue-700 flex items-center space-x-2">
                      <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      <span>{career}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-blue-800 mb-2">Recommended Colleges</h4>
                <ul className="space-y-1">
                  {careerRecommendations[topCategory.category]?.colleges?.slice(0, 3).map((college, index) => (
                    <li key={index} className="text-blue-700 flex items-center space-x-2">
                      <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      <span>{college}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <Graph
            data={chartData}
            type="bar"
            title="Career Category Scores"
            colors={['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899']}
          />
          
          <Graph
            data={pieChartData}
            type="pie"
            title="Career Interest Distribution"
            colors={['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899']}
          />
        </div>

        {/* Top 3 Career Recommendations */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Top 3 Career Recommendations</h2>
          
          <div className="space-y-6">
            {top3Categories.map((category, index) => {
              const recommendation = careerRecommendations[category.category];
              const scoreColor = getScoreColor(category.score, 25);
              
              return (
                <div key={index} className="border-2 border-gray-200 rounded-xl p-6 hover:border-blue-300 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800">{category.category}</h3>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-sm text-gray-600">Score: {category.score}/25</span>
                          <span
                            className="px-2 py-1 rounded-full text-xs font-medium text-white"
                            style={{ backgroundColor: scoreColor }}
                          >
                            {getScoreLevel(category.score, 25)}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => setSelectedCareer(selectedCareer === category.category ? null : category.category)}
                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm"
                    >
                      {selectedCareer === category.category ? 'Hide Details' : 'Show Details'}
                    </button>
                  </div>

                  {selectedCareer === category.category && recommendation && (
                    <div className="mt-4 space-y-4 bg-gray-50 rounded-lg p-4">
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-2">Future Goals</h4>
                        <p className="text-gray-700">{recommendation.futureGoals}</p>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-2">Career Options</h4>
                        <div className="flex flex-wrap gap-2">
                          {recommendation.careers.map((career, idx) => (
                            <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                              {career}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-2">Skills to Develop</h4>
                        <div className="flex flex-wrap gap-2">
                          {recommendation.skills?.map((skill, idx) => (
                            <span key={idx} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Detailed Scores */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Detailed Category Scores</h2>
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
            >
              {showDetails ? 'Hide Details' : 'Show Details'}
            </button>
          </div>

          {showDetails && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(scores).map(([category, score]) => {
                const scoreColor = getScoreColor(score, 25);
                const scoreLevel = getScoreLevel(score, 25);
                
                return (
                  <div key={category} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-gray-800 text-sm">{category}</h4>
                      <span
                        className="px-2 py-1 rounded-full text-xs font-medium text-white"
                        style={{ backgroundColor: scoreColor }}
                      >
                        {scoreLevel}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className="h-2 rounded-full"
                          style={{ width: `${(score / 25) * 100}%`, backgroundColor: scoreColor }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-gray-700">{score}/25</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Next Steps</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => window.location.href = '/career-test'}
              className="p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors text-left"
            >
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mb-2">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                </svg>
              </div>
              <h3 className="font-semibold text-gray-800 mb-1">Retake Test</h3>
              <p className="text-sm text-gray-600">Take the assessment again to see if your interests have changed</p>
            </button>
            
            <button
              onClick={() => window.location.href = '/student-dashboard'}
              className="p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors text-left"
            >
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mb-2">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                </svg>
              </div>
              <h3 className="font-semibold text-gray-800 mb-1">View Dashboard</h3>
              <p className="text-sm text-gray-600">Track your progress and explore more career options</p>
            </button>
            
            <button
              onClick={handleDownloadPDF}
              className="p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors text-left"
            >
              <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center mb-2">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
              </div>
              <h3 className="font-semibold text-gray-800 mb-1">Download Report</h3>
              <p className="text-sm text-gray-600">Get a detailed PDF report of your career assessment</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultPage;
