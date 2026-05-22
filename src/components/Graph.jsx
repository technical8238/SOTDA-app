import React from 'react';

const Graph = ({ data, type = 'bar', title, colors }) => {
  const renderBarChart = () => {
    const maxScore = Math.max(...data.map(item => item.score));
    
    return (
      <div className="space-y-4">
        {data.map((item, index) => (
          <div key={index} className="flex items-center space-x-4">
            <div className="w-48 text-sm font-medium text-gray-700 truncate">
              {item.name}
            </div>
            <div className="flex-1">
              <div className="w-full bg-gray-200 rounded-full h-8">
                <div
                  className="h-8 rounded-full flex items-center justify-end pr-3 text-white text-sm font-medium transition-all duration-500"
                  style={{
                    width: `${(item.score / maxScore) * 100}%`,
                    backgroundColor: item.color || colors?.[index % colors?.length] || '#3b82f6'
                  }}
                >
                  {item.score}
                </div>
              </div>
            </div>
            <div className="w-16 text-sm text-gray-600 text-right">
              {item.percentage || Math.round((item.score / maxScore) * 100)}%
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderPieChart = () => {
    const total = data.reduce((sum, item) => sum + item.value, 0);
    let currentAngle = 0;
    
    return (
      <div className="flex items-center justify-center">
        <div className="relative">
          <svg width="300" height="300" viewBox="0 0 300 300">
            {data.map((item, index) => {
              const percentage = (item.value / total) * 100;
              const angle = (percentage / 100) * 360;
              const startAngle = currentAngle;
              const endAngle = currentAngle + angle;
              
              const x1 = 150 + 120 * Math.cos((startAngle * Math.PI) / 180);
              const y1 = 150 + 120 * Math.sin((startAngle * Math.PI) / 180);
              const x2 = 150 + 120 * Math.cos((endAngle * Math.PI) / 180);
              const y2 = 150 + 120 * Math.sin((endAngle * Math.PI) / 180);
              
              const largeArcFlag = angle > 180 ? 1 : 0;
              
              currentAngle += angle;
              
              return (
                <g key={index}>
                  <path
                    d={`M 150 150 L ${x1} ${y1} A 120 120 0 ${largeArcFlag} 1 ${x2} ${y2} Z`}
                    fill={item.color || colors?.[index % colors?.length] || '#3b82f6'}
                    stroke="white"
                    strokeWidth="2"
                    className="hover:opacity-80 transition-opacity cursor-pointer"
                  />
                  {percentage > 5 && (
                    <text
                      x={150 + 80 * Math.cos(((startAngle + angle / 2) * Math.PI) / 180)}
                      y={150 + 80 * Math.sin(((startAngle + angle / 2) * Math.PI) / 180)}
                      fill="white"
                      fontSize="12"
                      fontWeight="bold"
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      {`${Math.round(percentage)}%`}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    );
  };

  const renderHorizontalBarChart = () => {
    const maxScore = Math.max(...data.map(item => item.score));
    
    return (
      <div className="space-y-3">
        {data.slice(0, 10).map((item, index) => (
          <div key={index} className="flex items-center space-x-3">
            <div className="w-40 text-xs font-medium text-gray-700 truncate">
              {item.name}
            </div>
            <div className="flex-1">
              <div className="w-full bg-gray-200 rounded-full h-6">
                <div
                  className="h-6 rounded-full flex items-center justify-end pr-2 text-white text-xs font-medium transition-all duration-500"
                  style={{
                    width: `${(item.score / maxScore) * 100}%`,
                    backgroundColor: item.color || colors?.[index % colors?.length] || '#3b82f6'
                  }}
                >
                  {item.score}
                </div>
              </div>
            </div>
            <div className="w-12 text-xs text-gray-600 text-right">
              {item.percentage || Math.round((item.score / maxScore) * 100)}%
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderRadarChart = () => {
    const categories = data.slice(0, 6); // Limit to 6 categories for radar chart
    const maxScore = Math.max(...categories.map(item => item.score));
    const centerX = 150;
    const centerY = 150;
    const radius = 100;
    
    const points = categories.map((item, index) => {
      const angle = (index * 360 / categories.length - 90) * Math.PI / 180;
      const distance = (item.score / maxScore) * radius;
      return {
        x: centerX + distance * Math.cos(angle),
        y: centerY + distance * Math.sin(angle),
        label: item.name,
        value: item.score
      };
    });
    
    const polygonPoints = points.map(p => `${p.x},${p.y}`).join(' ');
    
    return (
      <div className="flex flex-col items-center">
        <svg width="300" height="300" viewBox="0 0 300 300">
          {/* Grid circles */}
          {[0.2, 0.4, 0.6, 0.8, 1].map((scale, index) => (
            <circle
              key={index}
              cx={centerX}
              cy={centerY}
              r={radius * scale}
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="1"
            />
          ))}
          
          {/* Axes */}
          {categories.map((_, index) => {
            const angle = (index * 360 / categories.length - 90) * Math.PI / 180;
            const x = centerX + radius * Math.cos(angle);
            const y = centerY + radius * Math.sin(angle);
            return (
              <line
                key={index}
                x1={centerX}
                y1={centerY}
                x2={x}
                y2={y}
                stroke="#e5e7eb"
                strokeWidth="1"
              />
            );
          })}
          
          {/* Data polygon */}
          <polygon
            points={polygonPoints}
            fill="#3b82f6"
            fillOpacity="0.3"
            stroke="#3b82f6"
            strokeWidth="2"
          />
          
          {/* Data points */}
          {points.map((point, index) => (
            <circle
              key={index}
              cx={point.x}
              cy={point.y}
              r="4"
              fill="#3b82f6"
              stroke="white"
              strokeWidth="2"
            />
          ))}
          
          {/* Labels */}
          {categories.map((item, index) => {
            const angle = (index * 360 / categories.length - 90) * Math.PI / 180;
            const labelRadius = radius + 20;
            const x = centerX + labelRadius * Math.cos(angle);
            const y = centerY + labelRadius * Math.sin(angle);
            
            return (
              <text
                key={index}
                x={x}
                y={y}
                fontSize="10"
                fontWeight="bold"
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#374151"
              >
                {item.name.split(' ')[0]}
              </text>
            );
          })}
        </svg>
        
        {/* Legend */}
        <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
          {categories.map((item, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-gray-700">{item.name}: {item.score}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const defaultColors = [
    '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', 
    '#ec4899', '#14b8a6', '#f97316', '#06b6d4', '#84cc16'
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-6">{title}</h3>
      
      {type === 'bar' && renderBarChart()}
      {type === 'horizontal-bar' && renderHorizontalBarChart()}
      {type === 'pie' && renderPieChart()}
      {type === 'radar' && renderRadarChart()}
      
      {/* Legend for pie chart */}
      {type === 'pie' && (
        <div className="mt-6 grid grid-cols-2 gap-2">
          {data.map((item, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div
                className="w-4 h-4 rounded"
                style={{ backgroundColor: item.color || defaultColors[index % defaultColors.length] }}
              ></div>
              <span className="text-sm text-gray-700">{item.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Graph;
