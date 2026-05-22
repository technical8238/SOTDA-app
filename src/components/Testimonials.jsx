import React, { useState, useEffect } from 'react';
import { FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: '12th Grade Student',
    avatar: '👩‍🎓',
    rating: 5,
    text: 'SOTDA helped me discover my passion for design. The career assessment was incredibly accurate and the guidance I received was invaluable. I am now pursuing B.Des at NIFT!',
  },
  {
    id: 2,
    name: 'Rahul Verma',
    role: 'Engineering Student',
    avatar: '👨‍💻',
    rating: 5,
    text: 'I was confused between engineering and commerce. The psychometric test gave me clear insights into my strengths. Best decision I made was taking this test!',
  },
  {
    id: 3,
    name: 'Ananya Patel',
    role: 'Medical Student',
    avatar: '👩‍⚕️',
    rating: 4,
    text: 'The detailed report showed me exactly where my aptitude lies. The career recommendations were spot on. I highly recommend SOTDA to every student.',
  },
  {
    id: 4,
    name: 'Arjun Singh',
    role: 'BBA Student',
    avatar: '👨‍💼',
    rating: 5,
    text: 'As a 10th pass student, I was lost about my career path. SOTDA\'s guidance after 10th section and career test helped me choose the right stream. Thank you!',
  },
  {
    id: 5,
    name: 'Meera Joshi',
    role: 'Law Student',
    avatar: '👩‍⚖️',
    rating: 5,
    text: 'The skill analysis report was eye-opening. It highlighted my logical thinking and reasoning abilities which led me to pursue law. Great platform!',
  },
  {
    id: 6,
    name: 'Vikram Reddy',
    role: 'Research Fellow',
    avatar: '👨‍🔬',
    rating: 4,
    text: 'I was unsure about research as a career. The aptitude test confirmed my analytical strengths and gave me the confidence to pursue research. Excellent tool!',
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const itemsPerPage = typeof window !== 'undefined' && window.innerWidth < 768 ? 1 : 3;
  const maxIndex = Math.max(0, testimonials.length - itemsPerPage);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, maxIndex]);

  const handlePrev = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const visibleTestimonials = testimonials.slice(currentIndex, currentIndex + itemsPerPage);

  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-badge">Testimonials</span>
          <h2 className="section-title">What Students Say About Us</h2>
          <p className="section-subtitle">Real stories from students who found their career path with SOTDA</p>
        </div>

        <div className="testimonials-carousel">
          <button className="carousel-btn prev-btn" onClick={handlePrev} aria-label="Previous">
            <FaChevronLeft />
          </button>

          <div className="testimonials-grid">
            {visibleTestimonials.map((testimonial) => (
              <div key={testimonial.id} className="testimonial-card">
                <div className="quote-icon">
                  <FaQuoteLeft />
                </div>
                <div className="testimonial-rating">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className={i < testimonial.rating ? 'star-filled' : 'star-empty'} />
                  ))}
                </div>
                <p className="testimonial-text">{testimonial.text}</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{testimonial.avatar}</div>
                  <div className="author-info">
                    <h5 className="author-name">{testimonial.name}</h5>
                    <p className="author-role">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="carousel-btn next-btn" onClick={handleNext} aria-label="Next">
            <FaChevronRight />
          </button>
        </div>

        <div className="carousel-dots">
          {[...Array(maxIndex + 1)].map((_, i) => (
            <button
              key={i}
              className={`dot ${i === currentIndex ? 'active' : ''}`}
              onClick={() => { setCurrentIndex(i); setIsAutoPlaying(false); }}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
