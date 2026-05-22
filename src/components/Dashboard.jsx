import React, { useState, useEffect } from 'react';
import { 
  FaHome, 
  FaBrain, 
  FaChartLine, 
  FaFileAlt, 
  FaUser, 
  FaCalendarAlt,
  FaSearch,
  FaDownload,
  FaTrophy,
  FaClock,
  FaBook,
  FaGraduationCap
} from 'react-icons/fa';

const Dashboard = ({ studentInfo, onNavigate }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [couponCode, setCouponCode] = useState('');
  const [recentActivity, setRecentActivity] = useState([]);
  const [careerProgress, setCareerProgress] = useState([]);
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    // Load mock data using setTimeout to avoid synchronous setState calls
    setTimeout(() => {
      setRecentActivity([
        { id: 1, type: 'test', title: 'Completed Career Assessment', date: '2 hours ago', icon: FaBrain },
        { id: 2, type: 'report', title: 'Generated Career Report', date: '1 day ago', icon: FaFileAlt },
        { id: 3, type: 'progress', title: 'Updated Career Goals', date: '3 days ago', icon: FaChartLine }
      ]);

      setCareerProgress([
        { category: 'Tech Expert (IT & Digital)', progress: 85, color: '#3b82f6' },
        { category: 'Business & Management', progress: 72, color: '#10b981' },
        { category: 'Marketing & Media', progress: 68, color: '#f59e0b' },
        { category: 'Research & Innovation', progress: 61, color: '#8b5cf6' }
      ]);

      setRecommendations([
        { 
          title: 'Software Engineering', 
          description: 'High demand career with excellent growth prospects',
          match: 92,
          type: 'career'
        },
        { 
          title: 'Data Science', 
          description: 'Combine analytics with business insights',
          match: 88,
          type: 'career'
        },
        { 
          title: 'Product Management', 
          description: 'Lead product development and strategy',
          match: 76,
          type: 'career'
        }
      ]);
    }, 0);
  }, []);

  const handleCouponSubmit = (e) => {
    e.preventDefault();
    if (couponCode.trim()) {
      // Simulate coupon code validation
      alert(`Coupon code "${couponCode}" would be validated here. This would load personalized career data.`);
      setCouponCode('');
    }
  };

  const menuItems = [
    { id: 'home', label: 'Home', icon: FaHome },
    { id: 'career-test', label: 'Career Test', icon: FaBrain },
    { id: 'career-progress', label: 'Career Progress', icon: FaChartLine },
    { id: 'student-report', label: 'Student Report', icon: FaFileAlt },
    { id: 'profile', label: 'Profile Management', icon: FaUser },
    { id: 'events', label: 'Upcoming Events', icon: FaCalendarAlt }
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'home':
        return (
          <div className="space-y-6">
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl p-6 text-white">
              <h2 className="text-2xl font-bold mb-2">Welcome back, {studentInfo?.name || 'Student'}!</h2>
              <p className="mb-4">Continue your career exploration journey</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white bg-opacity-20 rounded-lg p-4">
                  <div className="text-3xl font-bold">85%</div>
                  <div className="text-sm">Profile Completion</div>
                </div>
                <div className="bg-white bg-opacity-20 rounded-lg p-4">
                  <div className="text-3xl font-bold">3</div>
                  <div className="text-sm">Tests Completed</div>
                </div>
                <div className="bg-white bg-opacity-20 rounded-lg p-4">
                  <div className="text-3xl font-bold">12</div>
                  <div className="text-sm">Career Matches</div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {recentActivity.map(activity => (
                  <div key={activity.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <activity.icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-800">{activity.title}</div>
                      <div className="text-sm text-gray-500">{activity.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <button
                onClick={() => onNavigate('career-test')}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow text-left"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <FaBrain className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="text-lg font-semibold text-gray-800 mb-2">Take Career Test</h4>
                <p className="text-gray-600">Discover your ideal career path</p>
              </button>

              <button
                onClick={() => onNavigate('student-report')}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow text-left"
              >
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <FaFileAlt className="w-6 h-6 text-green-600" />
                </div>
                <h4 className="text-lg font-semibold text-gray-800 mb-2">View Reports</h4>
                <p className="text-gray-600">Access your assessment results</p>
              </button>
            </div>
          </div>
        );

      case 'career-progress':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Career Progress</h3>
              <div className="space-y-4">
                {careerProgress.map((item, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-700">{item.category}</span>
                      <span className="text-sm text-gray-500">{item.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="h-3 rounded-full transition-all duration-500"
                        style={{ width: `${item.progress}%`, backgroundColor: item.color }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Achievements</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3 p-4 bg-yellow-50 rounded-lg">
                  <FaTrophy className="w-8 h-8 text-yellow-600" />
                  <div>
                    <div className="font-semibold text-gray-800">Career Explorer</div>
                    <div className="text-sm text-gray-600">Completed first assessment</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
                  <FaGraduationCap className="w-8 h-8 text-blue-600" />
                  <div>
                    <div className="font-semibold text-gray-800">Quick Learner</div>
                    <div className="text-sm text-gray-600">Finished test in record time</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'student-report':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Student Report Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-blue-50 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-800 mb-2">Latest Assessment</h4>
                  <p className="text-blue-700 mb-2">Career Assessment Test</p>
                  <p className="text-sm text-blue-600">Completed: 2 days ago</p>
                  <button className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                    View Student Report
                  </button>
                </div>
                <div className="bg-green-50 rounded-lg p-4">
                  <h4 className="font-semibold text-green-800 mb-2">Top Career Match</h4>
                  <p className="text-green-700 mb-2">Software Engineering</p>
                  <p className="text-sm text-green-600">Match: 92%</p>
                  <button className="mt-3 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
                    Explore Career
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Report History</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <FaFileAlt className="w-5 h-5 text-gray-600" />
                    <div>
                      <div className="font-medium text-gray-800">Career Assessment Report</div>
                      <div className="text-sm text-gray-500">Generated 2 days ago</div>
                    </div>
                  </div>
                  <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm">
                    Download
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <FaFileAlt className="w-5 h-5 text-gray-600" />
                    <div>
                      <div className="font-medium text-gray-800">Skills Analysis Report</div>
                      <div className="text-sm text-gray-500">Generated 1 week ago</div>
                    </div>
                  </div>
                  <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm">
                    Download
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'profile':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Profile Management</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    defaultValue={studentInfo?.name || 'Student Name'}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    defaultValue={studentInfo?.email || 'student@example.com'}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Grade/Class</label>
                  <input
                    type="text"
                    defaultValue={studentInfo?.grade || '12th Grade'}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        );

      case 'events':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Upcoming Events</h3>
              <div className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-4 py-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-gray-800">Career Counseling Workshop</h4>
                      <p className="text-gray-600 text-sm mt-1">Learn about various career paths and opportunities</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500">Dec 15, 2024</div>
                      <div className="text-sm text-gray-500">10:00 AM</div>
                    </div>
                  </div>
                </div>
                <div className="border-l-4 border-green-500 pl-4 py-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-gray-800">College Fair</h4>
                      <p className="text-gray-600 text-sm mt-1">Meet representatives from top colleges</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500">Dec 20, 2024</div>
                      <div className="text-sm text-gray-500">2:00 PM</div>
                    </div>
                  </div>
                </div>
                <div className="border-l-4 border-purple-500 pl-4 py-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-gray-800">Industry Expert Talk</h4>
                      <p className="text-gray-600 text-sm mt-1">Insights from tech industry professionals</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500">Dec 25, 2024</div>
                      <div className="text-sm text-gray-500">3:00 PM</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Select a section</h3>
            <p className="text-gray-600">Choose an option from the left menu to get started.</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Left Sidebar */}
        <div className="w-64 bg-white shadow-lg min-h-screen">
          <div className="p-6">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                <FaGraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-800">Career Dashboard</h2>
                <p className="text-sm text-gray-600">Student Portal</p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="space-y-2">
              {menuItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    activeSection === item.id
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Coupon Code Input */}
          <div className="p-6 border-t">
            <h3 className="text-sm font-semibold text-gray-800 mb-3">Enter Coupon Code</h3>
            <form onSubmit={handleCouponSubmit}>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Enter code"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
                <button
                  type="submit"
                  className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                >
                  <FaSearch />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          {/* Career Recommendations */}
          <div className="mb-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Career Recommendations</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {recommendations.map((rec, index) => (
                  <div key={index} className="border rounded-lg p-4 hover:border-blue-300 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-gray-800">{rec.title}</h4>
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                        {rec.match}% Match
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-3">{rec.description}</p>
                    <button className="w-full px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm">
                      Learn More
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Dynamic Content */}
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
