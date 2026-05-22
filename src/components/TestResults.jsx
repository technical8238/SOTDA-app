import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Dummy test list fetcher (replace with API if needed)
const fetchAvailableTests = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 'career1', name: 'Aptitude Test', description: 'General aptitude and reasoning.' },
        { id: 'career2', name: 'Psychometric Test', description: 'Personality and career fit.' }
      ]);
    }, 1000);
  });
};

const TestResults = () => {
  const navigate = useNavigate();
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAvailableTests().then((data) => {
      setTests(data);
      setLoading(false);
    });
  }, []);

  const handleStartTest = () => {
    navigate('/career-test', { state: { scrollToList: true } });
  };

  return (
    <div className="d-flex flex-column align-items-center justify-content-center" style={{ minHeight: '60vh' }}>
      <img src="/test-empty.svg" alt="No Test" style={{ width: 80, marginBottom: 24 }} />
      <h2 className="mb-2">No Test Results Yet</h2>
      <p className="mb-4 text-muted" style={{ maxWidth: 400 }}>
        You haven't taken the career assessment test yet. Take the test to get your personalized career recommendations.
      </p>
      <button
        className="btn btn-primary"
        onClick={handleStartTest}
        disabled={loading || tests.length === 0}
        style={{ opacity: loading || tests.length === 0 ? 0.6 : 1 }}
      >
        {loading ? 'Loading...' : 'Start Career Test'}
      </button>
      {(!loading && tests.length === 0) && (
        <div className="mt-3 text-danger">No tests available right now.</div>
      )}
    </div>
  );
};

export default TestResults;
