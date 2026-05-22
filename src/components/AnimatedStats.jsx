import React, { useState, useEffect, useRef } from 'react';
import './AnimatedStats.css';

const statsData = [
  { id: 1, icon: '👥', target: 10000, suffix: '+', label: 'Students Guided', color: '#2196F3' },
  { id: 2, icon: '🏫', target: 500, suffix: '+', label: 'Colleges Listed', color: '#4CAF50' },
  { id: 3, icon: '📖', target: 1000, suffix: '+', label: 'Courses Available', color: '#FF9800' },
  { id: 4, icon: '🏆', target: 50, suffix: '+', label: 'Career Options', color: '#9C27B0' }
];

const Counter = ({ target, suffix, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const step = target / (duration / 16);

    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, target, duration]);

  return (
    <span ref={ref} className="stat-number">
      {count.toLocaleString()}{suffix}
    </span>
  );
};

const AnimatedStats = () => {
  return (
    <section className="animated-stats-section">
      <div className="container">
        <div className="row">
          {statsData.map((stat) => (
            <div key={stat.id} className="col-6 col-md-3 mb-4">
              <div className="stat-card" style={{ '--accent-color': stat.color }}>
                <div className="stat-icon-wrapper">
                  <span className="stat-icon">{stat.icon}</span>
                </div>
                <Counter target={stat.target} suffix={stat.suffix} />
                <p className="stat-label">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AnimatedStats;
