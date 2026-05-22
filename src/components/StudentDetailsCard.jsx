import React from 'react';
import { FaUser, FaGraduationCap, FaTicketAlt, FaExclamationTriangle } from 'react-icons/fa';

const StudentDetailsCard = ({ studentData }) => {
  if (!studentData) return null;

  const { studentInfo, registrationInfo } = studentData;

  return (
    <div style={{ marginBottom: '2rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '0 0 1.5rem 0', color: '#1f2937' }}>
        <FaUser style={{ marginRight: '0.5rem' }} /> Complete Student Details
      </h2>
      <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {/* Personal Information */}
          <div>
            <h4 style={{ margin: '0 0 0.5rem 0', color: '#374151', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FaUser /> Personal Information
            </h4>
            <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px' }}>
              <p style={{ margin: '0.5rem 0' }}><strong>Full Name:</strong> {studentInfo.name}</p>
              <p style={{ margin: '0.5rem 0' }}><strong>Email:</strong> {studentInfo.email}</p>
              <p style={{ margin: '0.5rem 0' }}><strong>Phone:</strong> {studentInfo.phone}</p>
              <p style={{ margin: '0.5rem 0' }}><strong>Grade/Class:</strong> {studentInfo.grade}</p>
            </div>
          </div>
          
          {/* Academic Information */}
          <div>
            <h4 style={{ margin: '0 0 0.5rem 0', color: '#374151', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FaGraduationCap /> Academic Information
            </h4>
            <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px' }}>
              <p style={{ margin: '0.5rem 0' }}><strong>Institute/School:</strong> {studentInfo.school}</p>
              <p style={{ margin: '0.5rem 0' }}><strong>Class:</strong> {studentInfo.class}</p>
            </div>
          </div>
          
          {/* Registration & Test Information */}
          <div>
            <h4 style={{ margin: '0 0 0.5rem 0', color: '#374151', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FaTicketAlt /> Registration & Test Information
            </h4>
            <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px' }}>
              <p style={{ margin: '0.5rem 0' }}><strong>Coupon Code:</strong> <span style={{ background: '#667eea', color: 'white', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>{studentInfo.couponCode}</span></p>
              <p style={{ margin: '0.5rem 0' }}><strong>Test ID:</strong> {studentInfo.testId}</p>
              <p style={{ margin: '0.5rem 0' }}><strong>Registration Date:</strong> {studentInfo.testDate}</p>
              <p style={{ margin: '0.5rem 0' }}><strong>Last Updated:</strong> {registrationInfo?.lastUpdated}</p>
              <p style={{ margin: '0.5rem 0' }}><strong>Test Status:</strong> 
                <span style={{ 
                  background: registrationInfo?.hasTestResults ? '#10b981' : '#f59e0b', 
                  color: 'white', 
                  padding: '0.25rem 0.5rem', 
                  borderRadius: '12px',
                  fontSize: '0.8rem',
                  marginLeft: '0.5rem'
                }}>
                  {registrationInfo?.hasTestResults ? 'Test Completed' : 'Registration Only'}
                </span>
              </p>
            </div>
          </div>
        </div>
        
        {/* Test not taken alert */}
        {!registrationInfo?.hasTestResults && (
          <div style={{ 
            background: '#fef3c7', 
            border: '1px solid #f59e0b', 
            padding: '1rem', 
            borderRadius: '8px',
            marginTop: '1.5rem'
          }}>
            <p style={{ margin: 0, color: '#92400e', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FaExclamationTriangle />
              <strong>Notice:</strong> You haven't taken the career assessment test yet. 
              Please take the test to get your personalized career recommendations.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDetailsCard;
