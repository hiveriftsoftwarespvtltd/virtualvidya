export interface College {
  id: string;
  name: string;
  logo: string;
  rating: number;
  reviews: number;
  courses: string[];
  feeRange: {
    min: number;
    max: number;
  };
  location: string;
  mode: string[];
  description: string;
  highlights: string[];
  eligibility: Record<string, string>;
  admissionProcess: string[];
  accreditations: string[];
}

export interface Course {
  id: string;
  name: string;
  fullName: string;
  description: string;
  duration: string;
  careerOpportunities: string[];
  averageSalary: string;
  faqs: { question: string; answer: string }[];
}

export const courses: Course[] = [
  {
    id: 'mba',
    name: 'MBA',
    fullName: 'Master of Business Administration',
    description: 'MBA is a postgraduate degree that focuses on business management and administration. It covers various aspects of business including marketing, finance, human resources, and operations.',
    duration: '2 Years',
    careerOpportunities: [
      'Business Analyst',
      'Marketing Manager',
      'Financial Analyst',
      'HR Manager',
      'Operations Manager',
      'Management Consultant'
    ],
    averageSalary: '₹6-15 LPA',
    faqs: [
      {
        question: 'What is the eligibility for MBA?',
        answer: 'Candidates must have a bachelor\'s degree in any discipline with a minimum of 50% marks from a recognized university.'
      },
      {
        question: 'Is online MBA valid?',
        answer: 'Yes, online MBA from UGC-approved universities is valid and recognized by employers across India and abroad.'
      },
      {
        question: 'What is the average fee for online MBA?',
        answer: 'The average fee for online MBA ranges from ₹80,000 to ₹2,50,000 depending on the university.'
      }
    ]
  },
  {
    id: 'bba',
    name: 'BBA',
    fullName: 'Bachelor of Business Administration',
    description: 'BBA is an undergraduate degree that provides foundational knowledge in business and management. It prepares students for careers in various business sectors.',
    duration: '3 Years',
    careerOpportunities: [
      'Business Development Executive',
      'Marketing Executive',
      'HR Executive',
      'Sales Manager',
      'Operations Executive'
    ],
    averageSalary: '₹3-7 LPA',
    faqs: [
      {
        question: 'What is the eligibility for BBA?',
        answer: 'Candidates must have completed 10+2 or equivalent from a recognized board with a minimum of 50% marks.'
      },
      {
        question: 'Can I do MBA after BBA?',
        answer: 'Yes, BBA graduates are eligible to pursue MBA from any recognized university.'
      }
    ]
  },
  {
    id: 'bca',
    name: 'BCA',
    fullName: 'Bachelor of Computer Applications',
    description: 'BCA is an undergraduate degree in computer applications. It covers programming languages, database management, networking, and software development.',
    duration: '3 Years',
    careerOpportunities: [
      'Software Developer',
      'Web Developer',
      'System Administrator',
      'Database Administrator',
      'Quality Assurance Analyst'
    ],
    averageSalary: '₹3-8 LPA',
    faqs: [
      {
        question: 'What is the eligibility for BCA?',
        answer: 'Candidates must have completed 10+2 with Mathematics as a subject and minimum 50% marks.'
      },
      {
        question: 'Can I do MCA after BCA?',
        answer: 'Yes, BCA graduates can pursue MCA for advanced computer science knowledge.'
      }
    ]
  },
  {
    id: 'mca',
    name: 'MCA',
    fullName: 'Master of Computer Applications',
    description: 'MCA is a postgraduate degree focused on advanced computer applications, software development, and information technology.',
    duration: '2 Years',
    careerOpportunities: [
      'Software Engineer',
      'Technical Lead',
      'Data Scientist',
      'Cloud Architect',
      'IT Manager',
      'Cybersecurity Analyst'
    ],
    averageSalary: '₹5-12 LPA',
    faqs: [
      {
        question: 'What is the eligibility for MCA?',
        answer: 'Candidates must have a bachelor\'s degree in Computer Applications, Computer Science, or related field with minimum 50% marks.'
      },
      {
        question: 'Is MCA equivalent to M.Tech?',
        answer: 'Yes, MCA is considered equivalent to M.Tech in Computer Science for most job opportunities.'
      }
    ]
  },
  {
    id: 'ba',
    name: 'BA',
    fullName: 'Bachelor of Arts',
    description: 'BA is an undergraduate degree offering specializations in humanities, social sciences, languages, and arts.',
    duration: '3 Years',
    careerOpportunities: [
      'Content Writer',
      'Journalist',
      'Teacher',
      'Public Relations Officer',
      'Social Worker'
    ],
    averageSalary: '₹2.5-6 LPA',
    faqs: [
      {
        question: 'What specializations are available in BA?',
        answer: 'BA offers specializations in English, History, Political Science, Economics, Psychology, Sociology, and more.'
      },
      {
        question: 'Can I pursue MA after BA?',
        answer: 'Yes, BA graduates can pursue MA in their chosen specialization.'
      }
    ]
  },
  {
    id: 'ma',
    name: 'MA',
    fullName: 'Master of Arts',
    description: 'MA is a postgraduate degree offering advanced study in humanities, social sciences, and arts subjects.',
    duration: '2 Years',
    careerOpportunities: [
      'Professor/Lecturer',
      'Research Analyst',
      'Content Manager',
      'Policy Analyst',
      'Cultural Officer'
    ],
    averageSalary: '₹3-8 LPA',
    faqs: [
      {
        question: 'What is the eligibility for MA?',
        answer: 'Candidates must have a bachelor\'s degree in Arts or related field with minimum 50% marks.'
      }
    ]
  },
  {
    id: 'bcom',
    name: 'B.Com',
    fullName: 'Bachelor of Commerce',
    description: 'B.Com is an undergraduate degree focusing on commerce, accounting, finance, and business studies.',
    duration: '3 Years',
    careerOpportunities: [
      'Accountant',
      'Tax Consultant',
      'Financial Analyst',
      'Auditor',
      'Banking Officer'
    ],
    averageSalary: '₹3-7 LPA',
    faqs: [
      {
        question: 'What is the eligibility for B.Com?',
        answer: 'Candidates must have completed 10+2 with Commerce or any stream with minimum 50% marks.'
      },
      {
        question: 'Can I do CA after B.Com?',
        answer: 'Yes, B.Com graduates can pursue CA, CS, CMA, or M.Com for career advancement.'
      }
    ]
  },
  {
    id: 'mcom',
    name: 'M.Com',
    fullName: 'Master of Commerce',
    description: 'M.Com is a postgraduate degree offering advanced knowledge in commerce, accounting, taxation, and finance.',
    duration: '2 Years',
    careerOpportunities: [
      'Senior Accountant',
      'Finance Manager',
      'Investment Banker',
      'Tax Consultant',
      'Professor'
    ],
    averageSalary: '₹4-10 LPA',
    faqs: [
      {
        question: 'What is the eligibility for M.Com?',
        answer: 'Candidates must have a B.Com degree with minimum 50% marks from a recognized university.'
      }
    ]
  }
];

export const colleges: College[] = [
  {
    id: 'amity-online',
    name: 'Amity University Online',
    logo: 'amitylogo.png',
    rating: 4.6,
    reviews: 2450,
    courses: ['MBA', 'BBA', 'BCA', 'MCA', 'BA'],
    feeRange: { min: 90000, max: 220000 },
    location: 'Noida, Uttar Pradesh',
    mode: ['Online', 'Distance'],
    description: 'Amity University is one of India\'s leading private universities offering world-class online education with a focus on quality and innovation.',
    highlights: [
      'UGC Approved & NAAC A+ Accredited',
      'Industry-aligned curriculum',
      'Live interactive sessions',
      'Placement assistance',
      'International collaborations'
    ],
    eligibility: {
      'MBA': 'Bachelor\'s degree with 50% marks',
      'BBA': '10+2 with 50% marks',
      'BCA': '10+2 with Mathematics and 50% marks',
      'MCA': 'BCA/B.Sc (IT) with 50% marks',
      'BA': '10+2 with 50% marks'
    },
    admissionProcess: [
      'Fill the online application form',
      'Submit required documents',
      'Pay the admission fee',
      'Receive login credentials',
      'Start learning'
    ],
    accreditations: ['UGC', 'NAAC A+', 'AICTE']
  },
  {
    id: 'manipal-online',
    name: 'Manipal University Jaipur (MUJ) Online',
    logo: '1774414531_manipal-university-online-logomark.webp',
    rating: 4.7,
    reviews: 3200,
    courses: ['BCA', 'BBA', 'MBA', 'B.Com', 'MCA', 'M.Com', 'MA Economics', 'MA - JMC', 'MSc'],
    feeRange: { min: 80000, max: 180000 },
    location: 'Jaipur, Rajasthan',
    mode: ['Online'],
    description: 'Manipal University Jaipur (MUJ) Online offers premium online programs designed to deliver flexible, industry-oriented education and prepare professionals for international careers.',
    highlights: [
      'UGC-DEB Approved & NAAC A+ Accredited',
      'WES Approved for global academic & career opportunities',
      'Advanced digital campus and interactive LMS portal',
      'Renowned faculty & robust placement assistance support'
    ],
    eligibility: {
      'BCA': '10+2 or equivalent from a recognized board',
      'BBA': '10+2 or equivalent from a recognized board',
      'MBA': 'Bachelor\'s degree with 50% marks',
      'B.Com': '10+2 or equivalent from a recognized board',
      'MCA': 'BCA/Bachelor\'s degree with Math',
      'M.Com': 'B.Com or equivalent',
      'MA Economics': 'Bachelor\'s degree in any discipline',
      'MA - JMC': 'Bachelor\'s degree in any discipline',
      'MSc': 'Bachelor\'s degree in relevant science stream'
    },
    admissionProcess: [
      'Register online on the official admission portal',
      'Upload qualification certificates and document proof',
      'Undergo eligibility validation review',
      'Submit semester/program fee payment online',
      'Receive credentials and access the learning dashboard'
    ],
    accreditations: ['UGC-DEB', 'NAAC A+', 'WES Approved']
  },
  {
    id: 'lpu-online',
    name: 'Lovely Professional University (LPU) Online',
    logo: '1774415094_lovely-professional-university-distance-education.webp',
    rating: 4.5,
    reviews: 2800,
    courses: ['BBA', 'BCA', 'BA', 'MBA', 'MCA', 'M.Com', 'MA (English)', 'MA (History)', 'MA (Political Science)', 'MA (Sociology)', 'M.Sc (Economics)', 'M.Sc (Mathematics)', 'DBA', 'DCA'],
    feeRange: { min: 50000, max: 200000 },
    location: 'Jalandhar, Punjab',
    mode: ['Online'],
    description: 'Lovely Professional University (LPU) Online delivers top-tier, technology-driven higher education with flexible learning modes and premium career placement assistance.',
    highlights: [
      'UGC-DEB Approved & NAAC A++ Accredited',
      'WES Approved for academic and career pathways globally',
      'Interactive LMS with mobile app learning support',
      'Placement support through 1000+ corporate hiring partners'
    ],
    eligibility: {
      'BBA': '10+2 or equivalent from a recognized board',
      'BCA': '10+2 or equivalent from a recognized board',
      'BA': '10+2 or equivalent from a recognized board',
      'MBA': 'Bachelor\'s degree in any discipline',
      'MCA': 'BCA/Bachelor\'s degree with Math',
      'M.Com': 'B.Com or equivalent degree',
      'MA (English)': 'Bachelor\'s degree in any discipline',
      'MA (History)': 'Bachelor\'s degree in any discipline',
      'MA (Political Science)': 'Bachelor\'s degree in any discipline',
      'MA (Sociology)': 'Bachelor\'s degree in any discipline',
      'M.Sc (Economics)': 'Bachelor\'s degree in Economics/Mathematics/Statistics',
      'M.Sc (Mathematics)': 'Bachelor\'s degree in Mathematics',
      'DBA': '10+2 or equivalent from a recognized board',
      'DCA': '10+2 or equivalent from a recognized board'
    },
    admissionProcess: [
      'Fill up online application form on LPU portal',
      'Upload academic documents and scan of photograph',
      'Undergo qualification eligibility check validation',
      'Submit semester/program fee payment online',
      'Receive credentials and access the learning platform'
    ],
    accreditations: ['UGC-DEB', 'NAAC A++', 'WES Approved', 'AICTE']
  },
  {
    id: 'chandigarh-online',
    name: 'Chandigarh University Online',
    logo: '1774415420_chandigarh_university_logo.webp',
    rating: 4.6,
    reviews: 2100,
    courses: ['BBA', 'BCA', 'BA', 'MBA', 'MCA', 'M.Sc', 'MA'],
    feeRange: { min: 75000, max: 180400 },
    location: 'Mohali, Punjab',
    mode: ['Online'],
    description: 'Chandigarh University Online offers globally recognized degree programs built on industry-relevant pedagogy, featuring live virtual classes and dedicated job placement support.',
    highlights: [
      'UGC-DEB Approved & NAAC A+ Accredited',
      'Globally-benchmarked QS World University Rankings',
      'Advanced digital campus and live interactive modules',
      'Placement support through 900+ active hiring partners'
    ],
    eligibility: {
      'BBA': '10+2 or equivalent from a recognized board',
      'BCA': '10+2 or equivalent from a recognized board',
      'BA': '10+2 or equivalent from a recognized board',
      'MBA': 'Bachelor\'s degree in any discipline',
      'MCA': 'BCA/Bachelor\'s degree with Math',
      'M.Sc': 'Bachelor\'s degree in relevant science stream',
      'MA': 'Bachelor\'s degree in any discipline'
    },
    admissionProcess: [
      'Complete online registration on Chandigarh portal',
      'Upload qualification certificates and proofs',
      'Undergo eligibility verification validation check',
      'Submit semester/program fee payment online via portal',
      'Access university LMS and virtual workspace dashboard'
    ],
    accreditations: ['UGC-DEB', 'NAAC A+', 'AICTE']
  },
  {
    id: 'jain-online',
    name: 'Jain University Online',
    logo: 'jain-university-online.png',
    rating: 4.7,
    reviews: 2650,
    courses: ['MBA', 'BBA', 'BCA', 'MCA', 'B.Com', 'MA'],
    feeRange: { min: 95000, max: 230000 },
    location: 'Bangalore, Karnataka',
    mode: ['Online'],
    description: 'Jain University offers contemporary online education with emphasis on research and innovation.',
    highlights: [
      'Deemed-to-be University',
      'Research-driven approach',
      'Industry mentorship',
      'Placement support',
      'International exposure'
    ],
    eligibility: {
      'MBA': 'Bachelor\'s degree',
      'BBA': '10+2 pass',
      'BCA': '10+2 with Math',
      'MCA': 'BCA/Related degree',
      'B.Com': '10+2 pass',
      'MA': 'BA degree'
    },
    admissionProcess: [
      'Online application',
      'Document upload',
      'Fee payment',
      'Enrollment',
      'Course access'
    ],
    accreditations: ['UGC', 'NAAC A++', 'AICTE']
  },
  {
    id: 'dy-patil-online',
    name: 'DY Patil University Online',
    logo: 'dyp-online-logo (1).png',
    rating: 4.5,
    reviews: 1850,
    courses: ['BBA', 'MBA', 'BCA', 'MCA', 'Digital Marketing', 'HAHM'],
    feeRange: { min: 28000, max: 250000 },
    location: 'Navi Mumbai, Maharashtra',
    mode: ['Online'],
    description: 'DY Patil University delivers quality online education with a focus on practical skills and industry readiness.',
    highlights: [
      'UGC recognized',
      'Practical learning approach',
      'Industry collaborations',
      'Flexible schedules',
      'Student-centric support'
    ],
    eligibility: {
      'BBA': '10+2 or equivalent from a recognized board',
      'BCA': '10+2 or equivalent from a recognized board',
      'MBA': 'Bachelor\'s degree with minimum 50% marks',
      'MCA': 'Bachelor\'s degree with Mathematics at 10+2 or graduation level',
      'Digital Marketing': '10+2 pass or equivalent',
      'HAHM': '10+2 pass or equivalent'
    },
    admissionProcess: [
      'Fill application',
      'Document submission',
      'Fee deposit',
      'Admission letter',
      'Start program'
    ],
    accreditations: ['UGC', 'NAAC A++', 'AICTE']
  },
  {
    id: 'icfai-online',
    name: 'ICFAI University Online',
    logo: 'ICFAI University Online.png',
    rating: 4.4,
    reviews: 1650,
    courses: ['MBA', 'BBA', 'BA', 'M.Com'],
    feeRange: { min: 70000, max: 175000 },
    location: 'Hyderabad, Telangana',
    mode: ['Distance'],
    description: 'ICFAI University specializes in management and distance education with strong academic credentials.',
    highlights: [
      'Specialized in management',
      'Case study methodology',
      'Industry expert faculty',
      'Affordable programs',
      'Strong alumni base'
    ],
    eligibility: {
      'MBA': 'Graduation in any stream',
      'BBA': '10+2 pass',
      'BA': '10+2 pass',
      'M.Com': 'B.Com degree'
    },
    admissionProcess: [
      'Online registration',
      'Eligibility check',
      'Payment',
      'Confirmation',
      'Material dispatch'
    ],
    accreditations: ['UGC', 'AICTE']
  },
  {
    id: 'nmims-online',
    name: 'NMIMS Global Access (NMIMS)',
    logo: 'NMIMS.png',
    rating: 4.8,
    reviews: 3500,
    courses: ['BBA', 'B.Com', 'BBA (Business Analytics)', 'MBA', 'MBA WX'],
    feeRange: { min: 94000, max: 400000 },
    location: 'Mumbai, Maharashtra',
    mode: ['Online'],
    description: 'NMIMS Global Access School for Continuing Education provides premium online MBA and executive management programs with top-tier corporate linkages and globally-benchmarked curriculum.',
    highlights: [
      'UGC-DEB Approved & AACSB Accredited (Top 5% Business Schools globally)',
      'NAAC A+ Rating with premium brand value and recognition',
      'Flexible learning modes with option to pay Sem-wise, Yearly or Lumpsum',
      'Industry-driven specializations and corporate networking platform'
    ],
    eligibility: {
      'BBA': '10+2 passing from a recognized board with minimum 50% marks',
      'B.Com': '10+2 passing from a recognized board with minimum 50% marks',
      'BBA (Business Analytics)': '10+2 passing from a recognized board with minimum 50% marks',
      'MBA': 'Bachelor\'s degree in any discipline from a recognized university with minimum 50% marks',
      'MBA WX': 'Bachelor\'s degree with 50% marks + minimum 2 years of work experience'
    },
    admissionProcess: [
      'Fill up the registration form online on NMIMS portal',
      'Upload qualification details and required documents',
      'Schedule a verification interview/test validation if applicable',
      'Pay program fee online (Semester/Yearly/Lumpsum plan)',
      'Access university LMS and start class sessions'
    ],
    accreditations: ['UGC-DEB', 'NAAC A+', 'AACSB', 'AICTE']
  },
  {
    id: 'ignou',
    name: 'IGNOU',
    logo: 'IGNOU-Emblem.png',
    rating: 4.3,
    reviews: 5000,
    courses: ['MBA', 'BBA', 'BCA', 'MCA', 'BA', 'MA', 'B.Com', 'M.Com'],
    feeRange: { min: 50000, max: 120000 },
    location: 'New Delhi',
    mode: ['Distance'],
    description: 'IGNOU is India\'s largest open university offering affordable and accessible distance education.',
    highlights: [
      'Government university',
      'Most affordable fees',
      'Nationwide study centers',
      'Flexible examination system',
      'Wide course variety'
    ],
    eligibility: {
      'MBA': 'Graduation',
      'BBA': '10+2 pass',
      'BCA': '10+2 with Math',
      'MCA': 'BCA/B.Sc',
      'BA': '10+2 pass',
      'MA': 'BA degree',
      'B.Com': '10+2 pass',
      'M.Com': 'B.Com degree'
    },
    admissionProcess: [
      'Visit IGNOU website',
      'Register and apply',
      'Submit documents',
      'Pay fees online',
      'Collect study material'
    ],
    accreditations: ['UGC', 'DEB Approved']
  },



  {
    id: 'symbiosis-online',
    name: 'Symbiosis Centre for Distance Learning',
    logo: 'symbiosisdistancelearning_logo.png',
    rating: 4.6,
    reviews: 2300,
    courses: ['MBA', 'BBA', 'BCA', 'BA', 'B.Com'],
    feeRange: { min: 95000, max: 210000 },
    location: 'Pune, Maharashtra',
    mode: ['Distance'],
    description: 'Symbiosis offers quality distance education with strong brand recognition and academic excellence.',
    highlights: [
      'Premium institution',
      'Industry-aligned courses',
      'Strong placement record',
      'Comprehensive study material',
      'Regular counseling sessions'
    ],
    eligibility: {
      'MBA': 'Graduation with 50% marks',
      'BBA': '10+2 pass',
      'BCA': '10+2 with Math',
      'BA': '10+2 pass',
      'B.Com': '10+2 pass'
    },
    admissionProcess: [
      'Online application',
      'Eligibility verification',
      'Fee submission',
      'Enrollment confirmation',
      'Study material delivery'
    ],
    accreditations: ['UGC', 'NAAC A++', 'AICTE']
  },
  {
    id: 'sikkim-manipal',
    name: 'Sikkim Manipal University (SMU) Online',
    logo: 'Logo_of_Sikkim_Manipal_University.jpg',
    rating: 4.5,
    reviews: 2700,
    courses: ['MBA', 'MCA', 'BBA', 'BA', 'B.Com', 'MA (English)', 'MA (Sociology)', 'MA (Political Science)', 'M.Com'],
    feeRange: { min: 75000, max: 120000 },
    location: 'Gangtok, Sikkim',
    mode: ['Online'],
    description: 'Sikkim Manipal University (SMU) Online offers premium online programs designed to deliver flexible, top-tier higher education and boost professional careers.',
    highlights: [
      'UGC-DEB Approved & AICTE Recognized',
      'Pioneer in distance & online education in India',
      'Advanced digital campus and e-learning resources',
      'Award-winning curriculum and placement support'
    ],
    eligibility: {
      'MBA': 'Bachelor\'s degree in any discipline',
      'MCA': 'BCA/Bachelor\'s degree with Math',
      'BBA': '10+2 or equivalent',
      'BA': '10+2 or equivalent',
      'B.Com': '10+2 or equivalent',
      'MA (English)': 'Bachelor\'s degree in any discipline',
      'MA (Sociology)': 'Bachelor\'s degree in any discipline',
      'MA (Political Science)': 'Bachelor\'s degree in any discipline',
      'M.Com': 'B.Com/Bachelor\'s degree in commerce'
    },
    admissionProcess: [
      'Fill up application form online',
      'Upload qualification certificates and photographs',
      'Complete online verification process',
      'Pay fees online via portal',
      'Access LMS and live sessions'
    ],
    accreditations: ['UGC-DEB', 'AICTE', 'NAAC A+']
  },
  {
    id: 'uttaranchal-online',
    name: 'Uttaranchal University Online',
    logo: 'uttranchaluniversity.png',
    rating: 4.4,
    reviews: 1450,
    courses: ['BA', 'BBA', 'BCA', 'MBA', 'MCA'],
    feeRange: { min: 55200, max: 96000 },
    location: 'Dehradun, Uttarakhand',
    mode: ['Online'],
    description: 'Uttaranchal University Online offers accredited programs that blend academic excellence with professional skill development to guide student careers globally.',
    highlights: [
      'UGC-DEB Approved & NAAC A+ Accredited',
      'Advanced curriculum customized for corporate readiness',
      'Digital campus with interactive video sessions & quizzes',
      'Career mapping counseling & active placement support'
    ],
    eligibility: {
      'BA': '10+2 or equivalent from a recognized board',
      'BBA': '10+2 or equivalent from a recognized board',
      'BCA': '10+2 or equivalent from a recognized board',
      'MBA': 'Bachelor\'s degree with 50% marks',
      'MCA': 'BCA/Bachelor\'s degree with Math'
    },
    admissionProcess: [
      'Fill the online registration application form',
      'Upload scan of qualification marksheets and photo',
      'Complete eligibility check verification review',
      'Pay standard course/semester fee online via portal',
      'Access online university portal learning dashboard'
    ],
    accreditations: ['UGC-DEB', 'NAAC A+', 'AICTE']
  },
  {
    id: 'sharda-online',
    name: 'Sharda University Online',
    logo: 'shardauniversity.png',
    rating: 4.5,
    reviews: 1800,
    courses: ['BBA', 'BCA', 'MBA', 'MCA'],
    feeRange: { min: 100000, max: 105000 },
    location: 'Greater Noida, Uttar Pradesh',
    mode: ['Online'],
    description: 'Sharda University Online delivers premium online programs using international educational standards, equipping students for top positions in global markets.',
    highlights: [
      'UGC-DEB Approved & NAAC A+ Accredited',
      'Globally-benchmarked curriculum design',
      'Advanced digital campus and live classroom modules',
      'Distinguished global faculty & dedicated placement cell'
    ],
    eligibility: {
      'BBA': '10+2 or equivalent from a recognized board',
      'BCA': '10+2 or equivalent from a recognized board',
      'MBA': 'Bachelor\'s degree with 50% marks',
      'MCA': 'BCA/Bachelor\'s degree with Math'
    },
    admissionProcess: [
      'Fill up Sharda Online application form online',
      'Submit academic qualification credentials',
      'Complete eligibility verification validation review',
      'Submit semester/program fee payment online',
      'Obtain credentials and access learning dashboard'
    ],
    accreditations: ['UGC-DEB', 'NAAC A+', 'AICTE']
  },
  {
    id: 'amrita-online',
    name: 'Amrita University Online',
    logo: 'amrita-university-online.webp',
    rating: 4.7,
    reviews: 2100,
    courses: ['BBA', 'BCA', 'B.Com', 'MBA', 'MCA', 'M.Com'],
    feeRange: { min: 90000, max: 260000 },
    location: 'Coimbatore, Tamil Nadu',
    mode: ['Online'],
    description: 'Amrita Vishwa Vidyapeetham Online delivers premium technology-enabled degree programs grounded in values, providing students with advanced industry skills and international support.',
    highlights: [
      'UGC-DEB Approved & NAAC A++ Accredited',
      'Ranked among India\'s Top 10 Universities (NIRF)',
      'Rich digital campus with interactive tutorials & workshops',
      'Robust global alumni network and active placement cell'
    ],
    eligibility: {
      'BBA': '10+2 or equivalent from a recognized board',
      'BCA': '10+2 or equivalent from a recognized board',
      'B.Com': '10+2 or equivalent from a recognized board',
      'MBA': 'Bachelor\'s degree with 50% marks',
      'MCA': 'BCA/Bachelor\'s degree with Math',
      'M.Com': 'B.Com or equivalent degree'
    },
    admissionProcess: [
      'Fill and submit the online application form',
      'Upload qualification marksheets and documents',
      'Complete eligibility check verification review',
      'Submit semester/program fee payment online via portal',
      'Obtain credentials and access the learning workspace'
    ],
    accreditations: ['UGC-DEB', 'NAAC A++', 'NIRF Ranked']
  },
  {
    id: 'kurukshetra-distance',
    name: 'Kurukshetra University (KUK) Distance',
    logo: 'kukuniversity.png',
    rating: 4.3,
    reviews: 1600,
    courses: ['MBA', 'BA', 'MA', 'B.Com', 'M.Com'],
    feeRange: { min: 55000, max: 130000 },
    location: 'Kurukshetra, Haryana',
    mode: ['Distance'],
    description: 'Kurukshetra University offers government-backed distance education with affordable fees.',
    highlights: [
      'Government university',
      'Established in 1956',
      'Low fee structure',
      'Regular examinations',
      'Multiple study centers'
    ],
    eligibility: {
      'MBA': 'Graduation',
      'BA': '10+2 pass',
      'MA': 'BA degree',
      'B.Com': '10+2 pass',
      'M.Com': 'B.Com degree'
    },
    admissionProcess: [
      'Visit university portal',
      'Register online',
      'Upload documents',
      'Pay fees',
      'Get study material'
    ],
    accreditations: ['UGC', 'NAAC A']
  },
  {
    id: 'annamalai-distance',
    name: 'Annamalai University',
    logo: 'annamalai_university_annamalainagar_logo.png',
    rating: 4.4,
    reviews: 2400,
    courses: ['MBA', 'MCA', 'BA', 'MA', 'B.Com', 'M.Com'],
    feeRange: { min: 60000, max: 140000 },
    location: 'Chidambaram, Tamil Nadu',
    mode: ['Distance'],
    description: 'Annamalai University is one of India\'s oldest universities offering quality distance education',
    highlights: [
      'Established university',
      'Wide course offerings',
      'Affordable education',
      'Strong alumni network',
      'Research facilities'
    ],
    eligibility: {
      'MBA': 'Graduation',
      'MCA': 'BCA/B.Sc',
      'BA': '10+2 pass',
      'MA': 'BA degree',
      'B.Com': '10+2 pass',
      'M.Com': 'B.Com degree'
    },
    admissionProcess: [
      'Online application',
      'Document submission',
      'Fee deposit',
      'Enrollment',
      'Material dispatch'
    ],
    accreditations: ['UGC', 'NAAC A+']
  },
  {
    id: 'amu-distance',
    name: 'Aligarh Muslim University Distance',
    logo: 'AligarhMuslimUniversityDistance.png',
    rating: 4.5,
    reviews: 2200,
    courses: ['MBA', 'BA', 'MA', 'B.Com', 'M.Com'],
    feeRange: { min: 55000, max: 125000 },
    location: 'Aligarh, Uttar Pradesh',
    mode: ['Distance'],
    description: 'AMU is a prestigious central university offering quality distance education programs.',
    highlights: [
      'Central university',
      'Rich legacy',
      'Quality education',
      'Nationwide recognition',
      'Affordable programs'
    ],
    eligibility: {
      'MBA': 'Graduation',
      'BA': '10+2 pass',
      'MA': 'BA degree',
      'B.Com': '10+2 pass',
      'M.Com': 'B.Com degree'
    },
    admissionProcess: [
      'Register on portal',
      'Fill application',
      'Upload credentials',
      'Pay fees',
      'Admission confirmation'
    ],
    accreditations: ['UGC', 'NAAC A', 'Central University']
  },
  {
    id: 'bharathiar-distance',
    name: 'Bharathiar University Distance',
    logo: 'BharathiarUniversity.png',
    rating: 4.4,
    reviews: 1900,
    courses: ['MBA', 'MCA', 'BA', 'MA', 'B.Com'],
    feeRange: { min: 58000, max: 135000 },
    location: 'Coimbatore, Tamil Nadu',
    mode: ['Distance'],
    description: 'Bharathiar University provides flexible distance learning with strong academic foundation.',
    highlights: [
      'State university',
      'Flexible learning',
      'Quality programs',
      'Regular support',
      'Good placements'
    ],
    eligibility: {
      'MBA': 'Graduation',
      'MCA': 'BCA/B.Sc',
      'BA': '10+2 pass',
      'MA': 'BA degree',
      'B.Com': '10+2 pass'
    },
    admissionProcess: [
      'Online registration',
      'Document upload',
      'Fee payment',
      'Admission',
      'Material provided'
    ],
    accreditations: ['UGC', 'NAAC A++']
  },
  {
    id: 'du-sol',
    name: 'Delhi University SOL',
    logo: 'DelhiUniversity.png',
    rating: 4.6,
    reviews: 3800,
    courses: ['BA', 'MA', 'B.Com', 'M.Com'],
    feeRange: { min: 50000, max: 100000 },
    location: 'Delhi',
    mode: ['Distance'],
    description: 'Delhi University\'s School of Open Learning offers premium distance education with DU brand value.',
    highlights: [
      'Delhi University brand',
      'High recognition',
      'Affordable fees',
      'Strong reputation',
      'Wide acceptance'
    ],
    eligibility: {
      'BA': '10+2 pass',
      'MA': 'BA degree',
      'B.Com': '10+2 pass',
      'M.Com': 'B.Com degree'
    },
    admissionProcess: [
      'DU portal registration',
      'Application submission',
      'Document verification',
      'Fee payment',
      'Enrollment complete'
    ],
    accreditations: ['UGC', 'Central University', 'NAAC A++']
  },
  {
    id: 'jamia-distance',
    name: 'Jamia Millia Islamia Distance',
    logo: 'JamiaMilliaIslamia.png',
    rating: 4.5,
    reviews: 2000,
    courses: ['MBA', 'BA', 'MA', 'B.Com', 'M.Com'],
    feeRange: { min: 60000, max: 135000 },
    location: 'New Delhi',
    mode: ['Distance'],
    description: 'Jamia is a premier central university offering quality distance education programs.',
    highlights: [
      'Central university',
      'NIRF ranked',
      'Quality education',
      'Modern infrastructure',
      'Career support'
    ],
    eligibility: {
      'MBA': 'Graduation',
      'BA': '10+2 pass',
      'MA': 'BA degree',
      'B.Com': '10+2 pass',
      'M.Com': 'B.Com degree'
    },
    admissionProcess: [
      'Online application',
      'Document submission',
      'Fee payment',
      'Admission letter',
      'Program begins'
    ],
    accreditations: ['UGC', 'NAAC A', 'Central University']
  },
  {
    id: 'pondicherry-distance',
    name: 'Pondicherry University Distance',
    logo: 'PondicherryUniversity.png',
    rating: 4.4,
    reviews: 1700,
    courses: ['MBA', 'MCA', 'MA', 'M.Com'],
    feeRange: { min: 65000, max: 145000 },
    location: 'Puducherry',
    mode: ['Distance'],
    description: 'Pondicherry University offers flexible distance education with strong academic standards.',
    highlights: [
      'Central university',
      'Quality programs',
      'Flexible schedule',
      'Good faculty',
      'Research focus'
    ],
    eligibility: {
      'MBA': 'Graduation with 50% marks',
      'MCA': 'BCA/B.Sc with Math',
      'MA': 'BA degree',
      'M.Com': 'B.Com degree'
    },
    admissionProcess: [
      'Visit portal',
      'Register and apply',
      'Upload documents',
      'Pay fees',
      'Get enrolled'
    ],
    accreditations: ['UGC', 'NAAC A++', 'Central University']
  },
  {
    id: 'ksou',
    name: 'Karnataka State Open University',
    logo: 'KarnatakaUniversity.png',
    rating: 4.3,
    reviews: 2500,
    courses: ['MBA', 'BBA', 'BA', 'MA', 'B.Com', 'M.Com'],
    feeRange: { min: 50000, max: 115000 },
    location: 'Mysore, Karnataka',
    mode: ['Distance'],
    description: 'KSOU is a dedicated open university providing accessible education to all sections of society.',
    highlights: [
      'State open university',
      'Very affordable',
      'Wide reach',
      'Flexible examinations',
      'Multiple programs'
    ],
    eligibility: {
      'MBA': 'Graduation',
      'BBA': '10+2 pass',
      'BA': '10+2 pass',
      'MA': 'BA degree',
      'B.Com': '10+2 pass',
      'M.Com': 'B.Com degree'
    },
    admissionProcess: [
      'Online registration',
      'Form submission',
      'Document upload',
      'Fee payment',
      'Material dispatch'
    ],
    accreditations: ['UGC', 'DEB']
  },
  {
    id: 'nalanda-open',
    name: 'Nalanda Open University',
    logo: 'NalandaUniversity.png',
    rating: 4.2,
    reviews: 1400,
    courses: ['MBA', 'BBA', 'BA', 'B.Com', 'M.Com'],
    feeRange: { min: 52000, max: 120000 },
    location: 'Patna, Bihar',
    mode: ['Distance'],
    description: 'Nalanda Open University offers affordable distance education with focus on accessibility.',
    highlights: [
      'State open university',
      'Affordable fees',
      'Regional presence',
      'Flexible learning',
      'Support centers'
    ],
    eligibility: {
      'MBA': 'Graduation',
      'BBA': '10+2 pass',
      'BA': '10+2 pass',
      'B.Com': '10+2 pass',
      'M.Com': 'B.Com degree'
    },
    admissionProcess: [
      'Visit website',
      'Register online',
      'Submit documents',
      'Pay fees',
      'Enrollment done'
    ],
    accreditations: ['UGC', 'DEB']
  },
  {
    id: 'netaji-open',
    name: 'Netaji Subhas Open University',
    logo: 'NetajiSubhashUniversity.png',
    rating: 4.3,
    reviews: 1800,
    courses: ['MBA', 'BCA', 'BA', 'MA', 'B.Com', 'M.Com'],
    feeRange: { min: 54000, max: 125000 },
    location: 'Kolkata, West Bengal',
    mode: ['Distance'],
    description: 'NSOU is West Bengal\'s open university providing quality distance education since 1997.',
    highlights: [
      'State open university',
      'Established presence',
      'Affordable programs',
      'Regular support',
      'Good infrastructure'
    ],
    eligibility: {
      'MBA': 'Graduation',
      'BCA': '10+2 with Math',
      'BA': '10+2 pass',
      'MA': 'BA degree',
      'B.Com': '10+2 pass',
      'M.Com': 'B.Com degree'
    },
    admissionProcess: [
      'Online application',
      'Document submission',
      'Fee payment',
      'Admission confirmation',
      'Study material'
    ],
    accreditations: ['UGC', 'DEB', 'NAAC B++']
  },
  {
    id: 'ycmou',
    name: 'Yashwantrao Chavan Maharashtra Open University',
    logo: 'YashwantraoUniversity-DKXShKe6.png',
    rating: 4.4,
    reviews: 2300,
    courses: ['MBA', 'BBA', 'BCA', 'BA', 'MA', 'B.Com', 'M.Com'],
    feeRange: { min: 56000, max: 130000 },
    location: 'Nashik, Maharashtra',
    mode: ['Distance'],
    description: 'YCMOU is Maharashtra\'s open university committed to providing quality distance education.',
    highlights: [
      'State open university',
      'Wide network',
      'Quality education',
      'Affordable fees',
      'Technology enabled'
    ],
    eligibility: {
      'MBA': 'Graduation',
      'BBA': '10+2 pass',
      'BCA': '10+2 with Math',
      'BA': '10+2 pass',
      'MA': 'BA degree',
      'B.Com': '10+2 pass',
      'M.Com': 'B.Com degree'
    },
    admissionProcess: [
      'Register on portal',
      'Fill form',
      'Upload documents',
      'Pay fees',
      'Get study material'
    ],
    accreditations: ['UGC', 'DEB', 'NAAC A']
  },
  {
    id: 'galgotias-university',
    name: 'Galgotias University Online',
    logo: 'Logo_of_Sikkim_Manipal_University.jpg',
    rating: 4.8,
    reviews: 1850,
    courses: ['MBA', 'MCA', 'M.Com', 'English', 'Economics', 'BBA', 'BCA'],
    feeRange: { min: 40200, max: 84200 },
    location: 'Greater Noida, Uttar Pradesh',
    mode: ['Online'],
    description: 'Galgotias University is a leading private university offering world-class online programs designed to prepare students for successful careers in global industries.',
    highlights: [
      'UGC-DEB Approved & NAAC A+ Accredited',
      'Top-ranked private university in Uttar Pradesh',
      'Advanced LMS with live interactive lectures',
      'Robust placement assistance & career support'
    ],
    eligibility: {
      'MBA': 'Bachelor\'s degree with 50% marks',
      'MCA': 'BCA/B.Sc (IT/CS) with 50% marks',
      'M.Com': 'B.Com/Bachelor\'s degree in commerce',
      'English': 'Bachelor\'s degree in any discipline',
      'Economics': 'Bachelor\'s degree in any discipline',
      'BBA': '10+2 with 50% marks',
      'BCA': '10+2 with 50% marks'
    },
    admissionProcess: [
      'Fill the online application form',
      'Submit required academic and identity documents',
      'Pay the program/semester fee',
      'Receive admission confirmation and LMS credentials'
    ],
    accreditations: ['UGC-DEB', 'NAAC A+', 'AICTE']
  },
  {
    id: 'vit-online',
    name: 'Vellore Institute of Technology (VIT)',
    logo: 'vellore_logo.jfif',
    rating: 4.8,
    reviews: 3200,
    courses: ['MBA', 'MSc', 'MCA'],
    feeRange: { min: 144000, max: 180000 },
    location: 'Vellore, Tamil Nadu',
    mode: ['Online'],
    description: 'Vellore Institute of Technology (VIT) is a premier institute in India, recognized for its excellence in education and research, offering top-tier online programs.',
    highlights: [
      'UGC Approved & NAAC A++ Accredited',
      'Top Ranked in NIRF',
      'World-class digital infrastructure',
      'Industry-driven curriculum',
      'Global alumni network'
    ],
    eligibility: {
      'MBA': 'Bachelor\'s degree with minimum 50% marks',
      'MSc': 'Bachelor\'s degree in relevant science stream with 50% marks',
      'MCA': 'BCA or equivalent with Mathematics and 50% marks'
    },
    admissionProcess: [
      'Register online on the official portal',
      'Submit academic documents',
      'Pay the application fee',
      'Complete the verification process',
      'Get admission confirmation'
    ],
    accreditations: ['UGC', 'NAAC A++', 'AICTE']
  },
  {
    id: 'geu-online',
    name: 'Graphic Era University (GEU)',
    logo: 'graphic_era_logo.jfif',
    rating: 4.7,
    reviews: 2150,
    courses: ['BBA', 'BCOM hons', 'BCA', 'MBA', 'MCA'],
    feeRange: { min: 70000, max: 80000 },
    location: 'Dehradun, Uttarakhand',
    mode: ['Online'],
    description: 'Graphic Era University (GEU) offers industry-aligned online programs with a focus on practical skills and global exposure.',
    highlights: [
      'UGC & NAAC A+ Accredited',
      'Top Ranked in NIRF',
      'Experienced Faculty',
      'Excellent Placement Support'
    ],
    eligibility: {
      'BBA': '10+2 from a recognized board',
      'BCOM hons': '10+2 from a recognized board',
      'BCA': '10+2 with Mathematics from a recognized board',
      'MBA': 'Bachelor\'s degree with minimum 50% marks',
      'MCA': 'BCA or equivalent with Mathematics and 50% marks'
    },
    admissionProcess: [
      'Register online',
      'Submit required documents',
      'Pay the admission fee',
      'Complete the enrollment process'
    ],
    accreditations: ['UGC', 'NAAC A+', 'AICTE']
  },
  {
    id: 'adtu-online',
    name: 'Assam Down Town University (ADTU)',
    logo: 'assam_down_town_logo.png',
    rating: 4.5,
    reviews: 1850,
    courses: ['BBA', 'BCA', 'MBA', 'MCA'],
    feeRange: { min: 90000, max: 100000 },
    location: 'Guwahati, Assam',
    mode: ['Online'],
    description: 'Assam Down Town University (ADTU) is one of the leading universities in North East India, offering modern curriculum and industry-oriented online programs.',
    highlights: [
      'UGC Approved',
      'Industry-oriented curriculum',
      'Strong placement support',
      'Expert faculty members',
      'Modern digital learning platform'
    ],
    eligibility: {
      'BBA': '10+2 from a recognized board',
      'BCA': '10+2 from a recognized board with Mathematics',
      'MBA': "Bachelor's degree with minimum 50% marks",
      'MCA': 'BCA or equivalent degree with minimum 50% marks'
    },
    admissionProcess: [
      'Register online on the official portal',
      'Fill out the application form',
      'Pay the application fee (₹1,000)',
      'Submit the required documents',
      'Receive admission confirmation'
    ],
    accreditations: ['UGC', 'AICTE']
  },
  {
    id: 'vgu-online',
    name: 'Vivekanand Global University (VGU)',
    logo: 'vivekanad_global_logo.png',
    rating: 4.6,
    reviews: 1950,
    courses: ['BA', 'BBA', 'BCA', 'MA', 'MBA', 'MCA'],
    feeRange: { min: 21600, max: 67500 },
    location: 'Jaipur, Rajasthan',
    mode: ['Online'],
    description: 'Vivekanand Global University (VGU) provides globally recognized online degrees with a strong focus on practical skills and placements.',
    highlights: [
      'UGC & NAAC A+ Accredited',
      'Industry Collaborations',
      'Flexible Learning Paths',
      'Affordable Fee Structures',
      'Global Alumni Network'
    ],
    eligibility: {
      'BA': '10+2 from a recognized board',
      'BBA': '10+2 from a recognized board',
      'BCA': '10+2 from a recognized board with Mathematics',
      'MA': "Bachelor's degree from a recognized university",
      'MBA': "Bachelor's degree with minimum 50% marks",
      'MCA': 'BCA or equivalent degree with minimum 50% marks'
    },
    admissionProcess: [
      'Register online on the official portal',
      'Fill out the application form',
      'Pay the registration fee (₹1,000)',
      'Submit the required documents',
      'Receive admission confirmation'
    ],
    accreditations: ['UGC', 'NAAC A+', 'AICTE']
  },
  {
    id: 'dpu-pune-online',
    name: 'Dr. D. Y. Patil Vidyapeeth (DPU) Pune Online',
    logo: 'DY_patil_pune.png',
    rating: 4.6,
    reviews: 2150,
    courses: ['BBA', 'MBA', 'MCA', 'Digital Marketing', 'HAHM'],
    feeRange: { min: 28000, max: 250000 },
    location: 'Pune, Maharashtra',
    mode: ['Online'],
    description: 'Dr. D. Y. Patil Vidyapeeth, Pune offers UGC entitled online degree and certificate programs with a focus on holistic development and industry relevance.',
    highlights: [
      'UGC Entitled Programs',
      'NAAC A++ Accredited',
      'Flexible Online Learning',
      'Dedicated Placement Assistance',
      'World-class digital infrastructure'
    ],
    eligibility: {
      'BBA': '10+2 or equivalent from a recognized board',
      'MBA': "Bachelor's degree with minimum 50% marks",
      'MCA': "Bachelor's degree with Mathematics at 10+2 or graduation level",
      'Digital Marketing': '10+2 pass or equivalent',
      'HAHM': '10+2 pass or equivalent'
    },
    admissionProcess: [
      'Register on the online portal',
      'Submit academic documents',
      'Pay the required program fee',
      'Complete verification',
      'Receive enrollment details'
    ],
    accreditations: ['UGC', 'NAAC A++', 'AICTE']
  },
  {
    id: 'andhra-university-online',
    name: 'Andhra University Online',
    logo: 'andhra_university.jfif',
    rating: 4.6,
    reviews: 1950,
    courses: ['MA', 'MBA', 'MCA'],
    feeRange: { min: 57500, max: 76200 },
    location: 'Visakhapatnam, Andhra Pradesh',
    mode: ['Online'],
    description: 'Andhra University is a premier higher education institution offering top-notch UGC-entitled online degree programs, blending traditional values with modern learning techniques.',
    highlights: [
      'UGC Entitled Programs',
      'NAAC A++ Accredited',
      'Top-Ranked State University',
      'Interactive Online Learning Platform'
    ],
    eligibility: {
      'MA': 'Bachelor\'s degree from a recognized university',
      'MBA': 'Bachelor\'s degree with minimum 50% marks',
      'MCA': 'BCA or Bachelor\'s degree with Mathematics at 10+2 level'
    },
    admissionProcess: [
      'Fill up the online application form',
      'Submit academic qualification credentials',
      'Complete eligibility verification',
      'Pay application and program fees',
      'Access the learning dashboard'
    ],
    accreditations: ['UGC-DEB', 'NAAC A++', 'NIRF Ranked']
  },
  {
    id: 'parul-university-online',
    name: 'Parul University Online',
    logo: 'parul.png',
    rating: 4.5,
    reviews: 1800,
    courses: ['BA', 'BBA', 'BCA', 'MA', 'M.Com', 'M.Sc.', 'MSW', 'MCA', 'MBA'],
    feeRange: { min: 40000, max: 99000 },
    location: 'Vadodara, Gujarat',
    mode: ['Online'],
    description: 'Parul University offers dynamic, industry-aligned online programs designed to empower students with global perspectives and practical skills.',
    highlights: [
      'NAAC A++ Accredited',
      'UGC Entitled Programs',
      '100% Placement Assistance',
      'Interactive Live Sessions & Rich E-Learning Material'
    ],
    eligibility: {
      'BA': '10+2 from a recognized board',
      'BBA': '10+2 from a recognized board',
      'BCA': '10+2 from a recognized board',
      'MA': 'Bachelor\'s degree from a recognized university',
      'M.Com': 'B.Com or equivalent degree',
      'M.Sc.': 'Bachelor\'s degree in relevant stream',
      'MSW': 'Bachelor\'s degree in any discipline',
      'MCA': 'BCA or Bachelor\'s degree with Mathematics',
      'MBA': 'Bachelor\'s degree with minimum 50% marks'
    },
    admissionProcess: [
      'Register on the university portal',
      'Submit relevant academic documents',
      'Complete verification process',
      'Pay program fees online',
      'Receive admission confirmation and LMS access'
    ],
    accreditations: ['UGC', 'NAAC A++', 'AICTE']
  },
  {
    id: 'bennett-university-online',
    name: 'Bennett University Online',
    logo: 'bennett.jfif',
    rating: 4.6,
    reviews: 1400,
    courses: ['BBA', 'MBA'],
    feeRange: { min: 150000, max: 210000 },
    location: 'Greater Noida, Uttar Pradesh',
    mode: ['Online'],
    description: 'Bennett University, backed by the Times Group, offers contemporary online programs with a strong focus on industry readiness, practical skills, and global business strategies.',
    highlights: [
      'UGC Entitled Programs',
      'Times Group Legacy',
      'Strong Industry Connect & Placements',
      'Modern Interactive Learning Platform'
    ],
    eligibility: {
      'BBA': '10+2 from a recognized board',
      'MBA': 'Bachelor\'s degree from a recognized university'
    },
    admissionProcess: [
      'Apply online through the admission portal',
      'Upload academic records and KYC documents',
      'Complete profile evaluation',
      'Submit down payment/program fees',
      'Onboarding and commencement of classes'
    ],
    accreditations: ['UGC', 'AICTE']
  },
  {
    id: 'alliance-university-online',
    name: 'Alliance University Online',
    logo: 'alliance.jfif',
    rating: 4.5,
    reviews: 1350,
    courses: ['BBA', 'B.Com', 'MBA'],
    feeRange: { min: 90000, max: 175000 },
    location: 'Bengaluru, Karnataka',
    mode: ['Online'],
    description: 'Alliance University is a renowned private university recognized for its excellence in education, offering dynamic online programs designed to foster leadership and innovation.',
    highlights: [
      'UGC Entitled & AICTE Approved Programs',
      'Extensive Scholarship Matrix',
      'Global Alumni Network',
      'Industry-Integrated Curriculum'
    ],
    eligibility: {
      'BBA': '10+2 from a recognized board',
      'B.Com': '10+2 from a recognized board',
      'MBA': 'Bachelor\'s degree from a recognized university'
    },
    admissionProcess: [
      'Register and submit the online application form',
      'Provide academic transcripts and documents',
      'Undergo eligibility review',
      'Pay the registration and program fees',
      'Receive enrollment details and access LMS'
    ],
    accreditations: ['UGC', 'AICTE', 'NAAC Accredited']
  },
  {
    id: 'upes-online-university',
    name: 'UPES Online University',
    logo: 'UPES_logo.png',
    rating: 4.4,
    reviews: 1200,
    courses: ['MBA', 'BBA', 'MCA', 'BCA', 'Certificate'],
    feeRange: { min: 25000, max: 220000 },
    location: 'Dehradun, Uttarakhand',
    mode: ['Online'],
    description: 'UPES Online offers specialized, industry-focused programs in energy, IT, management, and more. It is designed for working professionals to upgrade their skills and advance their careers.',
    highlights: [
      'Domain-Focused Specializations',
      'Interactive Online Learning',
      'Industry-Aligned Curriculum',
      'Experienced Faculty'
    ],
    eligibility: {
      'BBA': '10+2 from a recognized board',
      'BCA': '10+2 from a recognized board',
      'MBA': 'Bachelor\'s degree from a recognized university',
      'MCA': 'Bachelor\'s degree in relevant field',
      'Certificate': 'Varies based on specific certification'
    },
    admissionProcess: [
      'Fill up the online application form',
      'Submit academic qualification credentials',
      'Complete eligibility verification',
      'Pay application and program fees',
      'Access the learning dashboard'
    ],
    accreditations: ['UGC', 'NAAC A']
  },
  {
    id: 'christ-university-online',
    name: 'Christ University Online (Delhi NCR)',
    logo: 'christ_logo.jfif',
    rating: 4.6,
    reviews: 1550,
    courses: ['BCom', 'BCA', 'MCA', 'MA', 'MSc'],
    feeRange: { min: 75000, max: 275000 },
    location: 'Delhi NCR, Ghaziabad',
    mode: ['Online'],
    description: 'Christ University Delhi NCR Campus offers rigorous and holistic online degree programs aimed at academic excellence and shaping ethical leaders for the future.',
    highlights: [
      'UGC Recognized Programs',
      'Flexible EMI Options',
      'Strong Academic Heritage',
      'Dedicated Placement Assistance'
    ],
    eligibility: {
      'BCom': '10+2 from a recognized board',
      'BCA': '10+2 from a recognized board',
      'MCA': 'Bachelor\'s degree with Mathematics',
      'MA': 'Bachelor\'s degree from a recognized university',
      'MSc': 'Bachelor\'s degree in relevant field'
    },
    admissionProcess: [
      'Register and verify email on the admission portal',
      'Fill detailed application and pay application fee',
      'Upload academic documents for eligibility check',
      'Pay admission and first installment fees',
      'Receive official ID and LMS access'
    ],
    accreditations: ['UGC', 'NAAC A']
  },
  {
    id: 'gla-online',
    name: 'GLA University Online',
    logo: 'https://www.gla.ac.in/images/gla-university-logo.png',
    rating: 4.6,
    reviews: 1450,
    courses: ['B.Com', 'BCA', 'MCA', 'BBA', 'MBA'],
    feeRange: { min: 71300, max: 105300 },
    location: 'Mathura, Uttar Pradesh',
    mode: ['Online'],
    description: 'GLA University Online provides industry-aligned undergraduate and postgraduate programs with top-tier digital infrastructure.',
    highlights: [
      'UGC Approved & NAAC A+ Accredited',
      'Industry-aligned curriculum',
      'Advanced digital learning platform',
      'Dedicated placement assistance'
    ],
    eligibility: {
      'B.Com': '10+2 passing from a recognized board',
      'BCA': '10+2 passing from a recognized board',
      'MCA': 'BCA/Bachelor\'s degree with Math',
      'BBA': '10+2 passing from a recognized board',
      'MBA': 'Bachelor\'s degree in any discipline with minimum 50% marks'
    },
    admissionProcess: [
      'Fill up the registration form online',
      'Upload qualification details and required documents',
      'Pay program fee online',
      'Access university LMS and start class sessions'
    ],
    accreditations: ['UGC', 'NAAC A+', 'AICTE']
  },
  {
    id: 'shoolini',
    name: 'Shoolini University Online',
    logo: 'https://shooliniuniversity.com/assets/images/logo.png',
    rating: 4.8,
    reviews: 800,
    courses: ['BBA', 'BCA', 'B.Com', 'MBA', 'MCA', 'M.Sc', 'MA'],
    feeRange: { min: 60000, max: 180000 },
    location: 'Solan, Himachal Pradesh',
    mode: ['Online'],
    description: 'Shoolini University is a research-driven private university recognized for its excellence in academics, research, and innovation.',
    highlights: [
      'UGC Approved & NAAC Accredited',
      'Top Private University in India',
      'Pay After Placement (PAP) Options available',
      'Scholarships available up to 38.5%'
    ],
    eligibility: {
      'BBA': '10+2 passing from a recognized board',
      'BCA': '10+2 passing from a recognized board',
      'B.Com': '10+2 passing from a recognized board',
      'MBA': 'Bachelor\'s degree with minimum 50% marks',
      'MCA': 'BCA/Bachelor\'s degree with Math',
      'M.Sc': 'Bachelor\'s degree in relevant field',
      'MA': 'Bachelor\'s degree'
    },
    admissionProcess: [
      'Fill up the registration form online',
      'Upload qualification details and required documents',
      'Pay program fee online',
      'Access university LMS and start class sessions'
    ],
    accreditations: ['UGC', 'NAAC', 'AICTE']
  },
  {
    id: 'jaypee-online',
    name: 'Jaypee University Online',
    logo: 'jaypee_logo.jfif',
    rating: 4.5,
    reviews: 650,
    courses: ['BBA', 'BCA', 'B.Com', 'MBA', 'MCA'],
    feeRange: { min: 80000, max: 200000 },
    location: 'Anoopshahr, Uttar Pradesh',
    mode: ['Online'],
    description: 'Jaypee University is a premier institution offering high-quality, industry-focused online undergraduate and postgraduate programs.',
    highlights: [
      'UGC Approved',
      'Industry-oriented Curriculum',
      'Advanced Learning Management System',
      'Strong Corporate Connect'
    ],
    eligibility: {
      'BBA': '10+2 passing from a recognized board',
      'BCA': '10+2 passing from a recognized board',
      'B.Com': '10+2 passing from a recognized board',
      'MBA': 'Bachelor\'s degree with minimum 50% marks',
      'MCA': 'BCA/Bachelor\'s degree with Mathematics'
    },
    admissionProcess: [
      'Fill up the registration form online',
      'Upload academic documents for verification',
      'Pay program fee online',
      'Receive enrollment credentials'
    ],
    accreditations: ['UGC']
  }
];



// export const colleges: College[] = [
//   {
//     id: 'amity-online',
//     name: 'Amity University Online',
//     logo: '1774080843_amity-online-university-logo_2.webp',
//     rating: 4.6,
//     reviews: 2450,
//     courses: ['MBA', 'BBA', 'BCA', 'MCA', 'BA'],
//     feeRange: { min: 90000, max: 220000 },
//     location: 'Noida, Uttar Pradesh',
//     mode: ['Online', 'Distance'],
//     description: 'Amity University is one of India\'s leading private universities offering world-class online education.',
//     highlights: [],
//     eligibility: {},
//     admissionProcess: [],
//     accreditations: ['UGC', 'NAAC A+', 'AICTE']
//   },
//   {
//     id: 'manipal-online',
//     name: 'Manipal University Jaipur Online',
//     logo: '1774414531_manipal-university-online-logomark.webp',
//     rating: 4.7,
//     reviews: 3200,
//     courses: ['MBA', 'BBA', 'BCA', 'MCA', 'M.Com'],
//     feeRange: { min: 100000, max: 250000 },
//     location: 'Jaipur, Rajasthan',
//     mode: ['Online'],
//     description: 'Manipal University offers premium online education.',
//     highlights: [],
//     eligibility: {},
//     admissionProcess: [],
//     accreditations: ['UGC', 'NAAC A', 'WES Approved']
//   },
//   {
//     id: 'lpu-online',
//     name: 'Lovely Professional University Online',
//     logo: '1774415094_lovely-professional-university-distance-education.webp',
//     rating: 4.5,
//     reviews: 2800,
//     courses: ['MBA', 'BBA', 'BCA', 'BA'],
//     feeRange: { min: 75000, max: 180000 },
//     location: 'Jalandhar, Punjab',
//     mode: ['Online'],
//     description: 'LPU offers affordable online education.',
//     highlights: [],
//     eligibility: {},
//     admissionProcess: [],
//     accreditations: ['UGC', 'NAAC A++', 'AICTE']
//   },
//   {
//     id: 'chandigarh-online',
//     name: 'Chandigarh University Online',
//     logo: '1774415420_chandigarh_university_logo.webp',
//     rating: 4.6,
//     reviews: 2100,
//     courses: ['MBA', 'BBA', 'BCA', 'MCA'],
//     feeRange: { min: 80000, max: 190000 },
//     location: 'Mohali, Punjab',
//     mode: ['Online'],
//     description: 'Chandigarh University provides innovative programs.',
//     highlights: [],
//     eligibility: {},
//     admissionProcess: [],
//     accreditations: ['UGC', 'NAAC A+', 'AICTE']
//   },
//   {
//     id: 'jain-online',
//     name: 'Jain University Online',
//     logo: '1774085790_jain_university-logo.webp',
//     rating: 4.7,
//     reviews: 2650,
//     courses: ['MBA', 'BBA', 'BCA', 'MCA'],
//     feeRange: { min: 95000, max: 230000 },
//     location: 'Bangalore, Karnataka',
//     mode: ['Online'],
//     description: 'Jain University offers modern online programs.',
//     highlights: [],
//     eligibility: {},
//     admissionProcess: [],
//     accreditations: ['UGC', 'NAAC A++', 'AICTE']
//   },
//   {
//     id: 'dy-patil-online',
//     name: 'DY Patil University Online',
//     logo: '1774414883_dpu-online-logomark.webp',
//     rating: 4.5,
//     reviews: 1850,
//     courses: ['MBA', 'BBA', 'BCA'],
//     feeRange: { min: 85000, max: 200000 },
//     location: 'Navi Mumbai, Maharashtra',
//     mode: ['Online'],
//     description: 'DY Patil provides quality online education.',
//     highlights: [],
//     eligibility: {},
//     admissionProcess: [],
//     accreditations: ['UGC', 'NAAC A', 'AICTE']
//   }
// ];
export const testimonials = [
  {
    name: 'Priya Sharma',
    course: 'MBA from Amity Online',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    text: 'Virtual Vidya helped me find the perfect online MBA program. The counseling team guided me through every step. Now I\'m pursuing my dream while working full-time!'
  },
  {
    name: 'Rahul Verma',
    course: 'BCA from Manipal Online',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    text: 'The platform made it so easy to compare colleges and courses. I found the best BCA program within my budget. Highly recommend Virtual Vidya!'
  },
  {
    name: 'Anjali Patel',
    course: 'M.Com from IGNOU',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    text: 'As a working professional, I needed a flexible learning option. Virtual Vidya helped me choose the right university and course. Great experience!'
  },
  {
    name: 'Vikram Singh',
    course: 'MBA from NMIMS Global',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    text: 'Excellent service! The team provided detailed information about each college. I enrolled in my top choice and couldn\'t be happier.'
  }
];
