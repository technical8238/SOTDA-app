// Student Management System for Career Assessment

// Generate unique coupon code
export const generateCouponCode = (name, phone) => {
  // Extract first 3 letters from name (remove spaces and convert to uppercase)
  const namePart = name.replace(/\s/g, '').toUpperCase().substring(0, 3);
  
  // Extract last 4 digits from phone number
  const phonePart = phone.slice(-4);
  
  // Combine name and phone parts
  const couponCode = `${namePart}${phonePart}`;
  
  return couponCode;
};

// Register new student
export const registerStudent = (studentData) => {
  const students = JSON.parse(localStorage.getItem('students') || '[]');
  
  // Check if email already exists
  if (students.find(s => s.email === studentData.email)) {
    throw new Error('Email already registered');
  }
  
  const newStudent = {
    id: Date.now(),
    name: studentData.name,
    email: studentData.email,
    phone: studentData.phone || '',
    grade: studentData.grade || '',
    couponCode: generateCouponCode(studentData.name, studentData.phone),
    testStatus: 'Not Attempted',
    testResult: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  students.push(newStudent);
  localStorage.setItem('students', JSON.stringify(students));
  
  return newStudent;
};

// Get student by coupon code
export const getStudentByCouponCode = (couponCode) => {
  const students = JSON.parse(localStorage.getItem('students') || '[]');
  return students.find(s => s.couponCode === couponCode);
};

// Get student by email
export const getStudentByEmail = (email) => {
  const students = JSON.parse(localStorage.getItem('students') || '[]');
  return students.find(s => s.email === email);
};

// Update student test results
export const updateStudentTestResult = (couponCode, testResult) => {
  const students = JSON.parse(localStorage.getItem('students') || '[]');
  const studentIndex = students.findIndex(s => s.couponCode === couponCode);
  
  if (studentIndex === -1) {
    throw new Error('Student not found');
  }
  
  students[studentIndex].testStatus = 'Completed';
  students[studentIndex].testResult = testResult;
  students[studentIndex].updatedAt = new Date().toISOString();
  
  localStorage.setItem('students', JSON.stringify(students));
  
  return students[studentIndex];
};

// Get all students
export const getAllStudents = () => {
  return JSON.parse(localStorage.getItem('students') || '[]');
};

// Delete student
export const deleteStudent = (couponCode) => {
  const students = JSON.parse(localStorage.getItem('students') || '[]');
  const filteredStudents = students.filter(s => s.couponCode !== couponCode);
  localStorage.setItem('students', JSON.stringify(filteredStudents));
  return true;
};

// Generate student report
export const generateStudentReport = (student) => {
  if (!student || student.testStatus !== 'Completed' || !student.testResult) {
    return null;
  }
  
  const { testResult } = student;
  
  return {
    studentInfo: {
      name: student.name,
      email: student.email,
      phone: student.phone,
      grade: student.grade,
      couponCode: student.couponCode,
      registrationDate: student.createdAt,
      testCompletionDate: student.updatedAt
    },
    testScores: testResult.scores || {},
    topCareer: testResult.top3Categories ? testResult.top3Categories[0] : null,
    top3Careers: testResult.top3Categories || [],
    recommendations: testResult.recommendations || [],
    completionPercentage: Object.keys(testResult.scores || {}).length > 0 ? 100 : 0,
    generatedAt: new Date().toISOString()
  };
};

// Clear all data (for testing)
export const clearAllStudentData = () => {
  localStorage.removeItem('students');
};
