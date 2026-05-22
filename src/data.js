// Mock data for students
export const students = [
  {
    couponCode: 'CN-GPS-10-0001',
    name: 'Rahul Sharma',
    class: '10th',
    course: 'Science',
    marks: '85%',
    info: 'Good in Mathematics and Science',
    psychometric: {
      skills: ['Analytical Thinking', 'Problem Solving'],
      interests: ['Engineering', 'Technology'],
      personality: 'Introverted, Logical'
    }
  },
  {
    couponCode: 'CN-GPS-10-0002',
    name: 'Priya Patel',
    class: '10th',
    course: 'Commerce',
    marks: '90%',
    info: 'Excellent in Accountancy',
    psychometric: {
      skills: ['Communication', 'Organization'],
      interests: ['Business', 'Finance'],
      personality: 'Extroverted, Ambitious'
    }
  },
  {
    couponCode: 'CN-GPS-12-0001',
    name: 'Amit Kumar',
    class: '12th',
    course: 'Science (PCM)',
    marks: '88%',
    info: 'Interested in Physics',
    psychometric: {
      skills: ['Research', 'Critical Thinking'],
      interests: ['Research', 'Academics'],
      personality: 'Curious, Detail-oriented'
    }
  },
  {
    couponCode: 'CN-ABC-10-0001',
    name: 'Sneha Gupta',
    class: '10th',
    course: 'Arts',
    marks: '92%',
    info: 'Creative and artistic',
    psychometric: {
      skills: ['Creativity', 'Expression'],
      interests: ['Arts', 'Design'],
      personality: 'Creative, Empathetic'
    }
  }
];

// Mock institutes
export const institutes = [
  { name: 'Gujarat Public School', code: 'GPS' },
  { name: 'ABC School', code: 'ABC' },
  { name: 'XYZ College', code: 'XYZ' },
  { name: 'Delhi Public School', code: 'DPS' },
  { name: 'Emerald Public School', code: 'EPS' },
  { name: 'St. Mary\'s Academy', code: 'SMA' },
  { name: 'Vidyapith Senior Secondary School', code: 'VSS' },
  { name: 'Kendriya Vidyalaya', code: 'KV' },
  { name: 'Modern School', code: 'MS' }
];

// Mock registered users (for demo purposes)
export const registeredUsers = [
  {
    id: 'user001',
    email: 'admin@gps.edu',
    password: 'password123', // In real app, this would be hashed
    fullName: 'School Admin',
    phone: '9876543210',
    institute: 'Gujarat Public School'
  }
];
