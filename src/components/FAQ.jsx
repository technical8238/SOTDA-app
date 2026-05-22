import React, { useState } from 'react';
import { FaChevronDown, FaQuestionCircle } from 'react-icons/fa';
import './FAQ.css';

const faqData = [
  {
    id: 1,
    question: 'What is SOTDA and how does it help students?',
    answer: 'SOTDA (Student Online Test & Development Academy) is a comprehensive career guidance platform that helps students discover their ideal career path through scientific assessment tests, personalized recommendations, and expert guidance. We serve students from 10th grade through graduation and beyond.'
  },
  {
    id: 2,
    question: 'How accurate is the Career Assessment Test?',
    answer: 'Our Career Assessment Test uses a scientifically designed 99-question psychometric evaluation with weighted scoring across 20 career categories. The test analyzes your interests, skills, and aptitudes to provide highly accurate career recommendations with confidence levels and match percentages.'
  },
  {
    id: 3,
    question: 'Is the career test free?',
    answer: 'Yes! The basic career assessment test is completely free. You can take the test, view your results, and get personalized career recommendations at no cost. Premium features like detailed PDF reports and one-on-one counseling sessions are available through our premium plans.'
  },
  {
    id: 4,
    question: 'How long does the career test take?',
    answer: 'The career assessment test consists of 99 questions and typically takes 20-30 minutes to complete. You can save your progress and resume later if needed. We recommend completing it in one sitting for the most accurate results.'
  },
  {
    id: 5,
    question: 'Can I retake the test?',
    answer: 'Yes, you can retake the career assessment test after 30 days. This allows you to see how your interests and skills may have evolved over time. Each test attempt generates a fresh report with updated recommendations.'
  },
  {
    id: 6,
    question: 'What information do I need to provide?',
    answer: 'You only need a valid coupon code provided by your institution to access the test. Basic information like your name and educational details are collected to personalize your report. We strictly protect your data privacy and never share personal information with third parties.'
  },
  {
    id: 7,
    question: 'How do I get my student report?',
    answer: 'After completing the career assessment test, your personalized Student Report is generated instantly. You can view it online, download it as a PDF, or share it with your parents and counselors using the share feature.'
  },
  {
    id: 8,
    question: 'Can parents or teachers see the report?',
    answer: 'Yes! You can share your report directly using the share button which uses your device\'s native sharing options. You can share via WhatsApp, Email, or any other platform. Institutions can also access aggregate reports for their students.'
  }
];

const FAQ = () => {
  const [openId, setOpenId] = useState(null);

  const toggleFAQ = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="faq-section">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-badge">FAQ</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">Find answers to common questions about our platform and services</p>
        </div>

        <div className="faq-container">
          <div className="faq-left">
            <div className="faq-illustration">
              <FaQuestionCircle className="faq-icon-large" />
              <h3>Still have questions?</h3>
              <p>Can't find the answer you're looking for? Please reach out to us.</p>
              <a href="/contact" className="btn btn-primary">Contact Us</a>
            </div>
          </div>

          <div className="faq-right">
            {faqData.map((faq) => (
              <div
                key={faq.id}
                className={`faq-item ${openId === faq.id ? 'active' : ''}`}
              >
                <button
                  className="faq-question"
                  onClick={() => toggleFAQ(faq.id)}
                  aria-expanded={openId === faq.id}
                >
                  <span>{faq.question}</span>
                  <FaChevronDown className="faq-chevron" />
                </button>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
