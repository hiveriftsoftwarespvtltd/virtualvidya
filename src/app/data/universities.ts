export interface University {
  id: string;
  name: string;
  rating: number;
  reviews: number;
  courses: number;
  feesMin: number;
  feesMax: number;
  ugcApproved: boolean;
  emiAvailable: boolean;
  logoUrl?: string;
}

// Generate unique logo images for each university using a consistent pattern
const logoImages = [
  'https://images.unsplash.com/photo-1636720706064-cfcb6a9026b4?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1719342399567-4b31027198b6?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1639741660848-a07ebe5e2ce0?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1679653226697-2b0fbf7c17f7?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1542725752-e9f7259b3881?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1583232705433-c2fee07be069?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1763627556398-0a8033ca0a8f?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1544822688-c5f41d2c1972?w=200&h=200&fit=crop'
];

export const universities: University[] = [
  {
    id: 'sikkim-manipal',
    name: 'Sikkim Manipal University (SMU) Online',
    rating: 5.0,
    reviews: 600,
    courses: 9,
    feesMin: 75000,
    feesMax: 120000,
    ugcApproved: true,
    emiAvailable: true,
    logoUrl: logoImages[0]
  },
  {
    id: 'imt-ghaziabad',
    name: 'IMT Ghaziabad',
    rating: 5.0,
    reviews: 1200,
    courses: 3,
    feesMin: 300000,
    feesMax: 700000,
    ugcApproved: true,
    emiAvailable: true,
    logoUrl: logoImages[1]
  },
  {
    id: 'woolf',
    name: 'Woolf University',
    rating: 5.0,
    reviews: 600,
    courses: 2,
    feesMin: 200000,
    feesMax: 500000,
    ugcApproved: true,
    emiAvailable: true,
    logoUrl: logoImages[2]
  },
  {
    id: 'atlas-skilltech',
    name: 'Atlas SkillTech University',
    rating: 5.0,
    reviews: 400,
    courses: 2,
    feesMin: 100000,
    feesMax: 300000,
    ugcApproved: true,
    emiAvailable: true,
    logoUrl: logoImages[3]
  },
  {
    id: 'iim-raipur',
    name: 'IIM Raipur',
    rating: 5.0,
    reviews: 600,
    courses: 7,
    feesMin: 200000,
    feesMax: 600000,
    ugcApproved: true,
    emiAvailable: true,
    logoUrl: logoImages[4]
  },
  {
    id: 'shoolini',
    name: 'Shoolini University Online',
    rating: 5.0,
    reviews: 500,
    courses: 2,
    feesMin: 40000,
    feesMax: 120000,
    ugcApproved: true,
    emiAvailable: true,
    logoUrl: logoImages[5]
  },
  {
    id: 'uttaranchal',
    name: 'Uttaranchal University Online',
    rating: 5.0,
    reviews: 800,
    courses: 12,
    feesMin: 55200,
    feesMax: 96000,
    ugcApproved: true,
    emiAvailable: true,
    logoUrl: logoImages[6]
  },
  {
    id: 'op-jindal',
    name: 'OP Jindal Global University',
    rating: 5.0,
    reviews: 1400,
    courses: 2,
    feesMin: 400000,
    feesMax: 900000,
    ugcApproved: true,
    emiAvailable: true,
    logoUrl: logoImages[7]
  },
  {
    id: 'michigan-state',
    name: 'Michigan State University',
    rating: 5.0,
    reviews: 1300,
    courses: 2,
    feesMin: 300000,
    feesMax: 800000,
    ugcApproved: true,
    emiAvailable: true,
    logoUrl: logoImages[0]
  },
  {
    id: 'ecornell',
    name: 'eCornell University',
    rating: 5.0,
    reviews: 1200,
    courses: 2,
    feesMin: 30000,
    feesMax: 850000,
    ugcApproved: true,
    emiAvailable: true,
    logoUrl: logoImages[1]
  },
  {
    id: 'duke',
    name: 'Duke Corporate Education',
    rating: 5.0,
    reviews: 500,
    courses: 2,
    feesMin: 350000,
    feesMax: 900000,
    ugcApproved: false,
    emiAvailable: false,
    logoUrl: logoImages[2]
  },
  {
    id: 'maryland',
    name: 'University of Maryland',
    rating: 5.0,
    reviews: 1200,
    courses: 2,
    feesMin: 350000,
    feesMax: 900000,
    ugcApproved: false,
    emiAvailable: false,
    logoUrl: logoImages[3]
  },
  {
    id: 'golden-gate',
    name: 'Golden Gate University',
    rating: 5.0,
    reviews: 450,
    courses: 2,
    feesMin: 300000,
    feesMax: 800000,
    ugcApproved: false,
    emiAvailable: false,
    logoUrl: logoImages[4]
  },
  {
    id: 'swiss-school',
    name: 'Swiss School of Business and Management',
    rating: 5.0,
    reviews: 500,
    courses: 1,
    feesMin: 250000,
    feesMax: 700000,
    ugcApproved: false,
    emiAvailable: false,
    logoUrl: logoImages[5]
  },
  {
    id: 'mica',
    name: 'MICA',
    rating: 5.0,
    reviews: 1200,
    courses: 2,
    feesMin: 150000,
    feesMax: 400000,
    ugcApproved: false,
    emiAvailable: false,
    logoUrl: logoImages[6]
  },
  {
    id: 'iim-kozhikode',
    name: 'IIM Kozhikode',
    rating: 5.0,
    reviews: 1300,
    courses: 8,
    feesMin: 20000,
    feesMax: 60000,
    ugcApproved: false,
    emiAvailable: false,
    logoUrl: logoImages[7]
  },
  {
    id: 'iit-bangalore',
    name: 'IIT Bangalore',
    rating: 5.0,
    reviews: 1500,
    courses: 8,
    feesMin: 100000,
    feesMax: 500000,
    ugcApproved: false,
    emiAvailable: false,
    logoUrl: logoImages[0]
  },
  {
    id: 'liverpool',
    name: 'Liverpool John Moores University',
    rating: 5.0,
    reviews: 650,
    courses: 1,
    feesMin: 250000,
    feesMax: 600000,
    ugcApproved: false,
    emiAvailable: false,
    logoUrl: logoImages[1]
  },
  {
    id: 'lingayas',
    name: "Lingaya's Vidyapeeth Online",
    rating: 5.0,
    reviews: 400,
    courses: 1,
    feesMin: 30000,
    feesMax: 100000,
    ugcApproved: false,
    emiAvailable: false,
    logoUrl: logoImages[2]
  },
  {
    id: 'chandigarh',
    name: 'Chandigarh University Online',
    rating: 5.0,
    reviews: 900,
    courses: 15,
    feesMin: 75000,
    feesMax: 180400,
    ugcApproved: true,
    emiAvailable: true,
    logoUrl: logoImages[3]
  },
  {
    id: 'bimtech',
    name: 'BIMTECH Online',
    rating: 5.0,
    reviews: 500,
    courses: 2,
    feesMin: 70000,
    feesMax: 200000,
    ugcApproved: false,
    emiAvailable: false,
    logoUrl: logoImages[4]
  },
  {
    id: 'lpu',
    name: 'Lovely Professional University (LPU) Online',
    rating: 5.0,
    reviews: 1100,
    courses: 14,
    feesMin: 50000,
    feesMax: 200000,
    ugcApproved: true,
    emiAvailable: true,
    logoUrl: logoImages[5]
  },
  {
    id: 'dy-patil',
    name: 'DY Patil University Online',
    rating: 5.0,
    reviews: 1850,
    courses: 5,
    feesMin: 28000,
    feesMax: 250000,
    ugcApproved: true,
    emiAvailable: true,
    logoUrl: logoImages[6]
  },
  {
    id: 'manipal',
    name: 'Manipal University Jaipur (MUJ) Online',
    rating: 4.6,
    reviews: 950,
    courses: 9,
    feesMin: 80000,
    feesMax: 180000,
    ugcApproved: true,
    emiAvailable: true,
    logoUrl: logoImages[7]
  },
  {
    id: 'jain',
    name: 'JAIN University Online',
    rating: 5.0,
    reviews: 4,
    courses: 9,
    feesMin: 95000,
    feesMax: 230000,
    ugcApproved: false,
    emiAvailable: true,
    logoUrl: logoImages[0]
  },
  {
    id: 'amity',
    name: 'Amity University Online',
    rating: 5.0,
    reviews: 10,
    courses: 8,
    feesMin: 49000, // Matching lowest fee BFP
    feesMax: 382660, // Matching highest fee BBA-MBA
    ugcApproved: true,
    emiAvailable: true,
    logoUrl: logoImages[1]
  },
  {
    id: 'galgotias-university',
    name: 'Galgotias University Online',
    rating: 4.8,
    reviews: 1850,
    courses: 7,
    feesMin: 40200,
    feesMax: 84200,
    ugcApproved: true,
    emiAvailable: true,
    logoUrl: logoImages[2]
  },
  {
    id: 'sharda-online',
    name: 'Sharda University Online',
    rating: 4.7,
    reviews: 1250,
    courses: 8,
    feesMin: 100000,
    feesMax: 105000,
    ugcApproved: true,
    emiAvailable: true,
    logoUrl: logoImages[3]
  },
  {
    id: 'amrita-online',
    name: 'Amrita University Online',
    rating: 4.7,
    reviews: 2100,
    courses: 21,
    feesMin: 90000,
    feesMax: 260000,
    ugcApproved: true,
    emiAvailable: true,
    logoUrl: logoImages[4]
  },
  {
    id: 'nmims',
    name: 'NMIMS Global Access (NMIMS) Online',
    rating: 4.8,
    reviews: 3500,
    courses: 5,
    feesMin: 94000,
    feesMax: 400000,
    ugcApproved: true,
    emiAvailable: true,
    logoUrl: logoImages[5]
  },
  {
    id: 'vit-online',
    name: 'Vellore Institute of Technology (VIT)',
    rating: 4.8,
    reviews: 3200,
    courses: 3,
    feesMin: 144000,
    feesMax: 180000,
    ugcApproved: true,
    emiAvailable: true,
    logoUrl: 'https://vit.ac.in/sites/default/files/vit-logo.png'
  },
  {
    id: 'geu-online',
    name: 'Graphic Era University (GEU)',
    rating: 4.7,
    reviews: 2150,
    courses: 5,
    feesMin: 70000,
    feesMax: 80000,
    ugcApproved: true,
    emiAvailable: true,
    logoUrl: 'https://geu.ac.in/wp-content/uploads/2023/12/geu-logo.svg'
  },
  {
    id: 'gla-online',
    name: 'GLA University Online',
    rating: 4.6,
    reviews: 1450,
    courses: 5,
    feesMin: 71300,
    feesMax: 105300,
    ugcApproved: true,
    emiAvailable: true,
    logoUrl: 'https://www.gla.ac.in/images/gla-university-logo.png'
  },
  {
    id: 'jaypee-online',
    name: 'Jaypee University Online',
    rating: 4.5,
    reviews: 650,
    courses: 5,
    feesMin: 80000,
    feesMax: 200000,
    ugcApproved: true,
    emiAvailable: false,
    logoUrl: 'jaypee_logo.jfif'
  }
];

export interface FeeDetail {
  sn: number;
  programName: string;
  registrationFee: number;
  tuitionFeePerYear: number;
  examinationFeePerYear: number;
  alumniFee: number;
  totalProgramFee: number;
  duration: string;
  standardFee?: number;
  scholarshipPercentage?: string;
  feesAfterScholarship?: number;
  semesterFee?: number;
}

export const universityDetailedFees: Record<string, FeeDetail[]> = {
  'galgotias-university': [
    { sn: 1, programName: 'MBA', registrationFee: 1200, tuitionFeePerYear: 35000, examinationFeePerYear: 4000, alumniFee: 1000, totalProgramFee: 80200, duration: '2 Years' },
    { sn: 2, programName: 'MCA', registrationFee: 1200, tuitionFeePerYear: 37000, examinationFeePerYear: 4000, alumniFee: 1000, totalProgramFee: 84200, duration: '2 Years' },
    { sn: 3, programName: 'M. Com.', registrationFee: 1200, tuitionFeePerYear: 20000, examinationFeePerYear: 4000, alumniFee: 1000, totalProgramFee: 50200, duration: '2 Years' },
    { sn: 4, programName: 'English', registrationFee: 1200, tuitionFeePerYear: 15000, examinationFeePerYear: 4000, alumniFee: 1000, totalProgramFee: 40200, duration: '2 Years' },
    { sn: 5, programName: 'Economics', registrationFee: 1200, tuitionFeePerYear: 15000, examinationFeePerYear: 4000, alumniFee: 1000, totalProgramFee: 40200, duration: '2 Years' },
    { sn: 6, programName: 'BBA', registrationFee: 1200, tuitionFeePerYear: 21000, examinationFeePerYear: 4000, alumniFee: 1000, totalProgramFee: 77000, duration: '3 Years' },
    { sn: 7, programName: 'BCA', registrationFee: 1200, tuitionFeePerYear: 23000, examinationFeePerYear: 4000, alumniFee: 1000, totalProgramFee: 83200, duration: '3 Years' }
  ],
  'sikkim-manipal': [
    { sn: 1, programName: 'MBA', registrationFee: 500, tuitionFeePerYear: 30000, examinationFeePerYear: 60000, alumniFee: 0, totalProgramFee: 120000, duration: '2 Years' },
    { sn: 2, programName: 'MCA', registrationFee: 500, tuitionFeePerYear: 27500, examinationFeePerYear: 55000, alumniFee: 0, totalProgramFee: 110000, duration: '2 Years' },
    { sn: 3, programName: 'BBA', registrationFee: 500, tuitionFeePerYear: 15000, examinationFeePerYear: 30000, alumniFee: 0, totalProgramFee: 90000, duration: '3 Years' },
    { sn: 4, programName: 'BA', registrationFee: 500, tuitionFeePerYear: 12500, examinationFeePerYear: 25000, alumniFee: 0, totalProgramFee: 75000, duration: '3 Years' },
    { sn: 5, programName: 'B.Com', registrationFee: 500, tuitionFeePerYear: 12500, examinationFeePerYear: 25000, alumniFee: 0, totalProgramFee: 75000, duration: '3 Years' },
    { sn: 6, programName: 'MA (English)', registrationFee: 500, tuitionFeePerYear: 18750, examinationFeePerYear: 37500, alumniFee: 0, totalProgramFee: 75000, duration: '2 Years' },
    { sn: 7, programName: 'MA (Sociology)', registrationFee: 500, tuitionFeePerYear: 18750, examinationFeePerYear: 37500, alumniFee: 0, totalProgramFee: 75000, duration: '2 Years' },
    { sn: 8, programName: 'MA (Political Science)', registrationFee: 500, tuitionFeePerYear: 18750, examinationFeePerYear: 37500, alumniFee: 0, totalProgramFee: 75000, duration: '2 Years' },
    { sn: 9, programName: 'M.Com', registrationFee: 500, tuitionFeePerYear: 18750, examinationFeePerYear: 37500, alumniFee: 0, totalProgramFee: 75000, duration: '2 Years' }
  ],
  'manipal': [
    { sn: 1, programName: 'BCA', registrationFee: 0, tuitionFeePerYear: 23250, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 139500, duration: '3 Years' },
    { sn: 2, programName: 'BBA', registrationFee: 0, tuitionFeePerYear: 23250, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 139500, duration: '3 Years' },
    { sn: 3, programName: 'MBA', registrationFee: 0, tuitionFeePerYear: 45000, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 180000, duration: '2 Years' },
    { sn: 4, programName: 'B.Com', registrationFee: 0, tuitionFeePerYear: 16500, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 99000, duration: '3 Years' },
    { sn: 5, programName: 'MCA', registrationFee: 0, tuitionFeePerYear: 39500, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 158000, duration: '2 Years' },
    { sn: 6, programName: 'M.Com', registrationFee: 0, tuitionFeePerYear: 27000, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 108000, duration: '2 Years' },
    { sn: 7, programName: 'MA Economics', registrationFee: 0, tuitionFeePerYear: 20000, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 80000, duration: '2 Years' },
    { sn: 8, programName: 'MA - JMC', registrationFee: 0, tuitionFeePerYear: 20000, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 80000, duration: '2 Years' },
    { sn: 9, programName: 'MSc', registrationFee: 0, tuitionFeePerYear: 20000, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 80000, duration: '2 Years' }
  ],
  'sharda-online': [
    { sn: 1, programName: 'BBA - General', registrationFee: 500, tuitionFeePerYear: 17500, examinationFeePerYear: 7000, alumniFee: 35000, totalProgramFee: 105000, duration: '3 Years' },
    { sn: 2, programName: 'BCA - General', registrationFee: 500, tuitionFeePerYear: 17500, examinationFeePerYear: 7000, alumniFee: 35000, totalProgramFee: 105000, duration: '3 Years' },
    { sn: 3, programName: 'MBA - Finance', registrationFee: 500, tuitionFeePerYear: 25000, examinationFeePerYear: 7000, alumniFee: 50000, totalProgramFee: 100000, duration: '2 Years' },
    { sn: 4, programName: 'MBA - Marketing', registrationFee: 500, tuitionFeePerYear: 25000, examinationFeePerYear: 7000, alumniFee: 50000, totalProgramFee: 100000, duration: '2 Years' },
    { sn: 5, programName: 'MBA - Human Resource Management', registrationFee: 500, tuitionFeePerYear: 25000, examinationFeePerYear: 7000, alumniFee: 50000, totalProgramFee: 100000, duration: '2 Years' },
    { sn: 6, programName: 'MBA - Healthcare & Hospital administration', registrationFee: 500, tuitionFeePerYear: 25000, examinationFeePerYear: 7000, alumniFee: 50000, totalProgramFee: 100000, duration: '2 Years' },
    { sn: 7, programName: 'MCA - Computer science and IT', registrationFee: 500, tuitionFeePerYear: 25000, examinationFeePerYear: 7000, alumniFee: 50000, totalProgramFee: 100000, duration: '2 Years' },
    { sn: 8, programName: 'MCA - Data Science', registrationFee: 500, tuitionFeePerYear: 25000, examinationFeePerYear: 7000, alumniFee: 50000, totalProgramFee: 100000, duration: '2 Years' }
  ],
  'uttaranchal': [
    { sn: 1, programName: 'BA - General', registrationFee: 72000, tuitionFeePerYear: 10200, examinationFeePerYear: 2500, alumniFee: 18400, totalProgramFee: 55200, duration: '3 Years' },
    { sn: 2, programName: 'BBA - General', registrationFee: 120000, tuitionFeePerYear: 17000, examinationFeePerYear: 2500, alumniFee: 32000, totalProgramFee: 96000, duration: '3 Years' },
    { sn: 3, programName: 'BCA - General', registrationFee: 120000, tuitionFeePerYear: 17000, examinationFeePerYear: 2500, alumniFee: 32000, totalProgramFee: 96000, duration: '3 Years' },
    { sn: 4, programName: 'MBA - Marketing Management', registrationFee: 140000, tuitionFeePerYear: 24500, examinationFeePerYear: 2500, alumniFee: 47000, totalProgramFee: 94000, duration: '2 Years' },
    { sn: 5, programName: 'MBA - Digital Marketing', registrationFee: 140000, tuitionFeePerYear: 24500, examinationFeePerYear: 2500, alumniFee: 47000, totalProgramFee: 94000, duration: '2 Years' },
    { sn: 6, programName: 'MBA - Human Resource Management', registrationFee: 140000, tuitionFeePerYear: 24500, examinationFeePerYear: 2500, alumniFee: 47000, totalProgramFee: 94000, duration: '2 Years' },
    { sn: 7, programName: 'MBA - Business Analytics', registrationFee: 140000, tuitionFeePerYear: 24500, examinationFeePerYear: 2500, alumniFee: 47000, totalProgramFee: 94000, duration: '2 Years' },
    { sn: 8, programName: 'MBA - Financial Management', registrationFee: 140000, tuitionFeePerYear: 24500, examinationFeePerYear: 2500, alumniFee: 47000, totalProgramFee: 94000, duration: '2 Years' },
    { sn: 9, programName: 'MBA - International Business', registrationFee: 140000, tuitionFeePerYear: 24500, examinationFeePerYear: 2500, alumniFee: 47000, totalProgramFee: 94000, duration: '2 Years' },
    { sn: 10, programName: 'MBA - Logistics & Supply Chain', registrationFee: 140000, tuitionFeePerYear: 24500, examinationFeePerYear: 2500, alumniFee: 47000, totalProgramFee: 94000, duration: '2 Years' },
    { sn: 11, programName: 'MBA - Information Technology', registrationFee: 140000, tuitionFeePerYear: 24500, examinationFeePerYear: 2500, alumniFee: 47000, totalProgramFee: 94000, duration: '2 Years' },
    { sn: 12, programName: 'MCA - General', registrationFee: 120000, tuitionFeePerYear: 24000, examinationFeePerYear: 2500, alumniFee: 46000, totalProgramFee: 92000, duration: '2 Years' }
  ],
  'amrita-online': [
    { sn: 1, programName: 'BBA - General', registrationFee: 700, tuitionFeePerYear: 23500, examinationFeePerYear: 2750, alumniFee: 0, totalProgramFee: 141000, duration: '3 Years' },
    { sn: 2, programName: 'BBA - Digital Marketing', registrationFee: 700, tuitionFeePerYear: 27500, examinationFeePerYear: 2750, alumniFee: 0, totalProgramFee: 165000, duration: '3 Years' },
    { sn: 3, programName: 'BBA - ACCA', registrationFee: 700, tuitionFeePerYear: 41667, examinationFeePerYear: 2750, alumniFee: 0, totalProgramFee: 250000, duration: '3 Years' },
    { sn: 4, programName: 'BCA - General', registrationFee: 700, tuitionFeePerYear: 23500, examinationFeePerYear: 2750, alumniFee: 0, totalProgramFee: 141000, duration: '3 Years' },
    { sn: 5, programName: 'BCA - AI & Data Science', registrationFee: 700, tuitionFeePerYear: 27500, examinationFeePerYear: 2750, alumniFee: 0, totalProgramFee: 165000, duration: '3 Years' },
    { sn: 6, programName: 'B.Com - General', registrationFee: 700, tuitionFeePerYear: 20000, examinationFeePerYear: 2750, alumniFee: 0, totalProgramFee: 120000, duration: '3 Years' },
    { sn: 7, programName: 'B.Com - International', registrationFee: 700, tuitionFeePerYear: 40500, examinationFeePerYear: 2750, alumniFee: 0, totalProgramFee: 243000, duration: '3 Years' },
    { sn: 8, programName: 'MBA - Fin, Mktg, HR, FinTech', registrationFee: 700, tuitionFeePerYear: 55000, examinationFeePerYear: 2750, alumniFee: 0, totalProgramFee: 220000, duration: '2 Years' },
    { sn: 9, programName: 'MBA - Operations', registrationFee: 700, tuitionFeePerYear: 56000, examinationFeePerYear: 2750, alumniFee: 0, totalProgramFee: 224000, duration: '2 Years' },
    { sn: 10, programName: 'MBA - Business Analytics', registrationFee: 700, tuitionFeePerYear: 56000, examinationFeePerYear: 2750, alumniFee: 0, totalProgramFee: 224000, duration: '2 Years' },
    { sn: 11, programName: 'MBA - General Management', registrationFee: 700, tuitionFeePerYear: 44000, examinationFeePerYear: 2750, alumniFee: 0, totalProgramFee: 176000, duration: '2 Years' },
    { sn: 12, programName: 'MBA - International', registrationFee: 700, tuitionFeePerYear: 65000, examinationFeePerYear: 2750, alumniFee: 0, totalProgramFee: 260000, duration: '2 Years' },
    { sn: 13, programName: 'MBA - AI', registrationFee: 700, tuitionFeePerYear: 61000, examinationFeePerYear: 2750, alumniFee: 0, totalProgramFee: 244000, duration: '2 Years' },
    { sn: 14, programName: 'MBA - ESG', registrationFee: 700, tuitionFeePerYear: 49000, examinationFeePerYear: 2750, alumniFee: 0, totalProgramFee: 196000, duration: '2 Years' },
    { sn: 15, programName: 'MCA - General', registrationFee: 700, tuitionFeePerYear: 35000, examinationFeePerYear: 2750, alumniFee: 0, totalProgramFee: 140000, duration: '2 Years' },
    { sn: 16, programName: 'MCA - AI (1st Semester)', registrationFee: 700, tuitionFeePerYear: 45000, examinationFeePerYear: 2750, alumniFee: 0, totalProgramFee: 195000, duration: '1 Semester' },
    { sn: 17, programName: 'MCA - AI (2,3,4 Semesters)', registrationFee: 700, tuitionFeePerYear: 50000, examinationFeePerYear: 2750, alumniFee: 0, totalProgramFee: 195000, duration: '3 Semesters' },
    { sn: 18, programName: 'MCA - Cyber (1st Semester)', registrationFee: 700, tuitionFeePerYear: 45000, examinationFeePerYear: 2750, alumniFee: 0, totalProgramFee: 195000, duration: '1 Semester' },
    { sn: 19, programName: 'MCA - Cyber (2,3,4 Semesters)', registrationFee: 700, tuitionFeePerYear: 50000, examinationFeePerYear: 2750, alumniFee: 0, totalProgramFee: 195000, duration: '3 Semesters' },
    { sn: 20, programName: 'M.Com - General', registrationFee: 700, tuitionFeePerYear: 22500, examinationFeePerYear: 2750, alumniFee: 0, totalProgramFee: 90000, duration: '2 Years' },
    { sn: 21, programName: 'M.Com - International', registrationFee: 700, tuitionFeePerYear: 30000, examinationFeePerYear: 2750, alumniFee: 0, totalProgramFee: 120000, duration: '2 Years' }
  ],
  'lpu': [
    { sn: 1, programName: 'M.Sc (Economics)', registrationFee: 20400, tuitionFeePerYear: 25000, examinationFeePerYear: 74240, alumniFee: 81600, totalProgramFee: 100000, duration: '4 Semesters' },
    { sn: 2, programName: 'MA (English)', registrationFee: 16400, tuitionFeePerYear: 20000, examinationFeePerYear: 59840, alumniFee: 65600, totalProgramFee: 80000, duration: '4 Semesters' },
    { sn: 3, programName: 'MA (History)', registrationFee: 16400, tuitionFeePerYear: 20000, examinationFeePerYear: 59840, alumniFee: 65600, totalProgramFee: 80000, duration: '4 Semesters' },
    { sn: 4, programName: 'M.Sc (Mathematics)', registrationFee: 20400, tuitionFeePerYear: 25000, examinationFeePerYear: 74240, alumniFee: 81600, totalProgramFee: 100000, duration: '4 Semesters' },
    { sn: 5, programName: 'MA (Political Science)', registrationFee: 16400, tuitionFeePerYear: 20000, examinationFeePerYear: 59840, alumniFee: 65600, totalProgramFee: 80000, duration: '4 Semesters' },
    { sn: 6, programName: 'MA (Sociology)', registrationFee: 16400, tuitionFeePerYear: 20000, examinationFeePerYear: 59840, alumniFee: 65600, totalProgramFee: 80000, duration: '4 Semesters' },
    { sn: 7, programName: 'M.Com', registrationFee: 20400, tuitionFeePerYear: 25000, examinationFeePerYear: 74240, alumniFee: 81600, totalProgramFee: 100000, duration: '4 Semesters' },
    { sn: 8, programName: 'MCA', registrationFee: 32400, tuitionFeePerYear: 40000, examinationFeePerYear: 117440, alumniFee: 129600, totalProgramFee: 160000, duration: '4 Semesters' },
    { sn: 9, programName: 'MBA', registrationFee: 40400, tuitionFeePerYear: 50000, examinationFeePerYear: 146240, alumniFee: 161600, totalProgramFee: 200000, duration: '4 Semesters' },
    { sn: 10, programName: 'BA', registrationFee: 16400, tuitionFeePerYear: 20000, examinationFeePerYear: 89760, alumniFee: 98400, totalProgramFee: 120000, duration: '6 Semesters' },
    { sn: 11, programName: 'BCA', registrationFee: 20400, tuitionFeePerYear: 25000, examinationFeePerYear: 111360, alumniFee: 122400, totalProgramFee: 150000, duration: '6 Semesters' },
    { sn: 12, programName: 'BBA', registrationFee: 20400, tuitionFeePerYear: 25000, examinationFeePerYear: 111360, alumniFee: 122400, totalProgramFee: 150000, duration: '6 Semesters' },
    { sn: 13, programName: 'Diploma in Business Administration (DBA)', registrationFee: 20400, tuitionFeePerYear: 25000, examinationFeePerYear: 37120, alumniFee: 40800, totalProgramFee: 50000, duration: '2 Semesters' },
    { sn: 14, programName: 'Diploma in Computer Applications (DCA)', registrationFee: 20400, tuitionFeePerYear: 25000, examinationFeePerYear: 37120, alumniFee: 40800, totalProgramFee: 50000, duration: '2 Semesters' }
  ],
  'chandigarh': [
    { sn: 1, programName: 'BBA', registrationFee: 1000, tuitionFeePerYear: 21875, examinationFeePerYear: 25, alumniFee: 43750, totalProgramFee: 131250, duration: '3 Years' },
    { sn: 2, programName: 'BBA - Business Analytics', registrationFee: 1000, tuitionFeePerYear: 27550, examinationFeePerYear: 13, alumniFee: 55100, totalProgramFee: 165300, duration: '3 Years' },
    { sn: 3, programName: 'BCA', registrationFee: 1000, tuitionFeePerYear: 22125, examinationFeePerYear: 25, alumniFee: 44250, totalProgramFee: 132750, duration: '3 Years' },
    { sn: 4, programName: 'BA - Journalism and Mass Communication (JMC)', registrationFee: 1000, tuitionFeePerYear: 21875, examinationFeePerYear: 25, alumniFee: 43750, totalProgramFee: 131250, duration: '3 Years' },
    { sn: 5, programName: 'MBA', registrationFee: 1000, tuitionFeePerYear: 41250, examinationFeePerYear: 25, alumniFee: 82500, totalProgramFee: 165000, duration: '2 Years' },
    { sn: 6, programName: 'MBA - Business Analytics', registrationFee: 1000, tuitionFeePerYear: 45000, examinationFeePerYear: 10, alumniFee: 90000, totalProgramFee: 180000, duration: '2 Years' },
    { sn: 7, programName: 'MCA', registrationFee: 1000, tuitionFeePerYear: 29063, examinationFeePerYear: 25, alumniFee: 58125, totalProgramFee: 116250, duration: '2 Years' },
    { sn: 8, programName: 'MA - Journalism and Mass Communication (MAJMC)', registrationFee: 1000, tuitionFeePerYear: 27188, examinationFeePerYear: 25, alumniFee: 54375, totalProgramFee: 108750, duration: '2 Years' },
    { sn: 9, programName: 'M.Sc Data Science', registrationFee: 1000, tuitionFeePerYear: 27500, examinationFeePerYear: 25, alumniFee: 55001, totalProgramFee: 110001, duration: '2 Years' },
    { sn: 10, programName: 'MA English', registrationFee: 1000, tuitionFeePerYear: 18750, examinationFeePerYear: 25, alumniFee: 37500, totalProgramFee: 75000, duration: '2 Years' },
    { sn: 11, programName: 'MA Economics', registrationFee: 1000, tuitionFeePerYear: 18750, examinationFeePerYear: 25, alumniFee: 37500, totalProgramFee: 75000, duration: '2 Years' },
    { sn: 12, programName: 'M.Sc Mathematics', registrationFee: 1000, tuitionFeePerYear: 18750, examinationFeePerYear: 25, alumniFee: 37500, totalProgramFee: 75000, duration: '2 Years' },
    { sn: 13, programName: 'MBA - Certificate Associates (Project Mgmt & Pwe)', registrationFee: 1000, tuitionFeePerYear: 45100, examinationFeePerYear: 18, alumniFee: 90200, totalProgramFee: 180400, duration: '2 Years' },
    { sn: 14, programName: 'BBA - Microsoft', registrationFee: 1000, tuitionFeePerYear: 23333, examinationFeePerYear: 20, alumniFee: 46667, totalProgramFee: 140000, duration: '3 Years' },
    { sn: 15, programName: 'BCA - Microsoft', registrationFee: 1000, tuitionFeePerYear: 23600, examinationFeePerYear: 20, alumniFee: 47200, totalProgramFee: 141600, duration: '3 Years' }
  ],
  'nmims': [
    { sn: 1, programName: 'BBA', registrationFee: 1200, tuitionFeePerYear: 25000, examinationFeePerYear: 800, alumniFee: 47000, totalProgramFee: 131000, duration: '3 Years' },
    { sn: 2, programName: 'B.Com', registrationFee: 1200, tuitionFeePerYear: 18000, examinationFeePerYear: 800, alumniFee: 33000, totalProgramFee: 94000, duration: '3 Years' },
    { sn: 3, programName: 'BBA - Business Analytics (2nd & 3rd Year)', registrationFee: 1200, tuitionFeePerYear: 30000, examinationFeePerYear: 800, alumniFee: 0, totalProgramFee: 145000, duration: '3 Years' },
    { sn: 4, programName: 'MBA', registrationFee: 1200, tuitionFeePerYear: 55000, examinationFeePerYear: 0, alumniFee: 105000, totalProgramFee: 196000, duration: '2 Years' },
    { sn: 5, programName: 'MBA WX (Working Executives)', registrationFee: 1500, tuitionFeePerYear: 0, examinationFeePerYear: 2500, alumniFee: 0, totalProgramFee: 400000, duration: '2 Years' }
  ],
  'vit-online': [
    { sn: 1, programName: 'MBA', registrationFee: 2360, tuitionFeePerYear: 81000, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 162000, duration: '2 Years' },
    { sn: 2, programName: 'MSc', registrationFee: 2360, tuitionFeePerYear: 76500, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 153000, duration: '2 Years' },
    { sn: 3, programName: 'MCA', registrationFee: 2360, tuitionFeePerYear: 72000, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 144000, duration: '2 Years' }
  ],
  'geu-online': [
    { sn: 1, programName: 'BBA', registrationFee: 0, tuitionFeePerYear: 21500, examinationFeePerYear: 1500, alumniFee: 2000, totalProgramFee: 75000, duration: '3 Years' },
    { sn: 2, programName: 'BCOM hons', registrationFee: 0, tuitionFeePerYear: 21500, examinationFeePerYear: 1500, alumniFee: 2000, totalProgramFee: 75000, duration: '3 Years' },
    { sn: 3, programName: 'BCA', registrationFee: 0, tuitionFeePerYear: 21500, examinationFeePerYear: 1500, alumniFee: 2000, totalProgramFee: 75000, duration: '3 Years' },
    { sn: 4, programName: 'MBA', registrationFee: 0, tuitionFeePerYear: 35000, examinationFeePerYear: 2500, alumniFee: 2500, totalProgramFee: 80000, duration: '2 Years' },
    { sn: 5, programName: 'MCA', registrationFee: 0, tuitionFeePerYear: 30000, examinationFeePerYear: 2500, alumniFee: 2500, totalProgramFee: 70000, duration: '2 Years' }
  ],
  'adtu-online': [
    { sn: 1, programName: 'BBA', registrationFee: 1000, tuitionFeePerYear: 15000, examinationFeePerYear: 0, alumniFee: 45000, totalProgramFee: 91000, duration: '3 Years' },
    { sn: 2, programName: 'BCA', registrationFee: 1000, tuitionFeePerYear: 15000, examinationFeePerYear: 0, alumniFee: 45000, totalProgramFee: 91000, duration: '3 Years' },
    { sn: 3, programName: 'MBA', registrationFee: 1000, tuitionFeePerYear: 25000, examinationFeePerYear: 0, alumniFee: 50000, totalProgramFee: 101000, duration: '2 Years' },
    { sn: 4, programName: 'MCA', registrationFee: 1000, tuitionFeePerYear: 22500, examinationFeePerYear: 0, alumniFee: 45000, totalProgramFee: 91000, duration: '2 Years' }
  ],
  'vgu-online': [
    { sn: 1, programName: 'BA', registrationFee: 1000, tuitionFeePerYear: 24000, examinationFeePerYear: 3000, alumniFee: 0, totalProgramFee: 61200, duration: '3 Years' },
    { sn: 2, programName: 'BBA', registrationFee: 1000, tuitionFeePerYear: 44000, examinationFeePerYear: 3000, alumniFee: 0, totalProgramFee: 112200, duration: '3 Years' },
    { sn: 3, programName: 'BCA', registrationFee: 1000, tuitionFeePerYear: 44000, examinationFeePerYear: 3000, alumniFee: 0, totalProgramFee: 112200, duration: '3 Years' },
    { sn: 4, programName: 'MA', registrationFee: 1000, tuitionFeePerYear: 36000, examinationFeePerYear: 3000, alumniFee: 0, totalProgramFee: 61200, duration: '2 Years' },
    { sn: 5, programName: 'MBA', registrationFee: 1000, tuitionFeePerYear: 75000, examinationFeePerYear: 3000, alumniFee: 0, totalProgramFee: 127500, duration: '2 Years' },
    { sn: 6, programName: 'MCA', registrationFee: 1000, tuitionFeePerYear: 75000, examinationFeePerYear: 3000, alumniFee: 0, totalProgramFee: 127500, duration: '2 Years' }
  ],
  'dpu-pune-online': [
    { sn: 1, programName: 'BBA', registrationFee: 0, tuitionFeePerYear: 48467, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 145400, duration: '3 Years' },
    { sn: 2, programName: 'MBA', registrationFee: 0, tuitionFeePerYear: 94700, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 189400, duration: '2 Years' },
    { sn: 3, programName: 'MBA Working Professional', registrationFee: 0, tuitionFeePerYear: 125000, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 250000, duration: '2 Years' },
    { sn: 4, programName: 'MCA', registrationFee: 0, tuitionFeePerYear: 70000, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 140000, duration: '2 Years' },
    { sn: 5, programName: 'Digital Marketing', registrationFee: 0, tuitionFeePerYear: 28000, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 28000, duration: 'Certificate' },
    { sn: 6, programName: 'HAHM', registrationFee: 0, tuitionFeePerYear: 28000, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 28000, duration: 'Certificate' }
  ],
  'gla-online': [
    { sn: 1, programName: 'B.Com (Hons.)', registrationFee: 500, tuitionFeePerYear: 20000, examinationFeePerYear: 3000, alumniFee: 1800, totalProgramFee: 71300, duration: '3 Years' },
    { sn: 2, programName: 'BCA', registrationFee: 500, tuitionFeePerYear: 29500, examinationFeePerYear: 3000, alumniFee: 1800, totalProgramFee: 99800, duration: '3 Years' },
    { sn: 3, programName: 'MCA', registrationFee: 500, tuitionFeePerYear: 43000, examinationFeePerYear: 3000, alumniFee: 1800, totalProgramFee: 94300, duration: '2 Years' },
    { sn: 4, programName: 'BBA', registrationFee: 500, tuitionFeePerYear: 29500, examinationFeePerYear: 3000, alumniFee: 1800, totalProgramFee: 99800, duration: '3 Years' },
    { sn: 5, programName: 'MBA', registrationFee: 500, tuitionFeePerYear: 48500, examinationFeePerYear: 3000, alumniFee: 1800, totalProgramFee: 105300, duration: '2 Years' }
  ],
  'shoolini': [
    { sn: 1, programName: 'BBA (PAP)', registrationFee: 500, standardFee: 135000, scholarshipPercentage: '17.00%', feesAfterScholarship: 112050, tuitionFeePerYear: 30000, semesterFee: 15000, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 90000, duration: '3 Years' },
    { sn: 2, programName: 'BBA (Non PAP)', registrationFee: 500, standardFee: 135000, scholarshipPercentage: '29.00%', feesAfterScholarship: 95850, tuitionFeePerYear: 32000, semesterFee: 16000, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 96000, duration: '3 Years' },
    { sn: 3, programName: 'BCA (PAP)', registrationFee: 500, standardFee: 135000, scholarshipPercentage: '17.00%', feesAfterScholarship: 112050, tuitionFeePerYear: 30000, semesterFee: 15000, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 90000, duration: '3 Years' },
    { sn: 4, programName: 'BCA (Non PAP)', registrationFee: 500, standardFee: 135000, scholarshipPercentage: '29.00%', feesAfterScholarship: 95850, tuitionFeePerYear: 32000, semesterFee: 16000, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 96000, duration: '3 Years' },
    { sn: 5, programName: 'B.Com (Hons) Non PAP', registrationFee: 500, standardFee: 120000, scholarshipPercentage: '25.00%', feesAfterScholarship: 90000, tuitionFeePerYear: 30000, semesterFee: 15000, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 90000, duration: '3 Years' },
    { sn: 6, programName: 'MBA (PAP)', registrationFee: 500, standardFee: 200000, scholarshipPercentage: '21.00%', feesAfterScholarship: 158000, tuitionFeePerYear: 63200, semesterFee: 31600, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 126400, duration: '2 Years' },
    { sn: 7, programName: 'MBA (Non PAP)', registrationFee: 500, standardFee: 200000, scholarshipPercentage: '35.00%', feesAfterScholarship: 130000, tuitionFeePerYear: 65000, semesterFee: 32500, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 130000, duration: '2 Years' },
    { sn: 8, programName: 'MCA (PAP)', registrationFee: 500, standardFee: 200000, scholarshipPercentage: '25.00%', feesAfterScholarship: 150000, tuitionFeePerYear: 60000, semesterFee: 30000, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 120000, duration: '2 Years' },
    { sn: 9, programName: 'MCA (Non PAP)', registrationFee: 500, standardFee: 200000, scholarshipPercentage: '35.00%', feesAfterScholarship: 130000, tuitionFeePerYear: 65000, semesterFee: 32500, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 130000, duration: '2 Years' },
    { sn: 10, programName: 'MBA Premium Non PAP', registrationFee: 500, standardFee: 200000, scholarshipPercentage: '10.00%', feesAfterScholarship: 180000, tuitionFeePerYear: 90000, semesterFee: 45000, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 180000, duration: '2 Years' },
    { sn: 11, programName: 'MSc Data Science Non PAP', registrationFee: 500, standardFee: 160000, scholarshipPercentage: '25.00%', feesAfterScholarship: 120000, tuitionFeePerYear: 60000, semesterFee: 30000, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 120000, duration: '2 Years' },
    { sn: 12, programName: 'MAJMC Non PAP', registrationFee: 500, standardFee: 130000, scholarshipPercentage: '38.50%', feesAfterScholarship: 80000, tuitionFeePerYear: 40000, semesterFee: 20000, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 80000, duration: '2 Years' },
    { sn: 13, programName: 'MA English Non PAP', registrationFee: 500, standardFee: 84000, scholarshipPercentage: '28.60%', feesAfterScholarship: 60000, tuitionFeePerYear: 30000, semesterFee: 15000, examinationFeePerYear: 0, alumniFee: 0, totalProgramFee: 60000, duration: '2 Years' }
  ],
  'jaypee-online': []
};

export interface AmityFeeDetail {
  sn: number;
  type: string;
  programName: string;
  direct: {
    semesterFee: number;
    oneTimeFee: number;
    annualFee: number;
    oneTimeDiscount: string;
    yearlyDiscount: string;
  };
  loan: {
    semesterFee: number;
    oneTimeFee: number;
    annualFee: number;
    oneTimeDiscount: string;
    yearlyDiscount: string;
  };
}

export const amityDetailedFees: AmityFeeDetail[] = [
  { sn: 1, type: 'UG', programName: 'BA', direct: { semesterFee: 19200, oneTimeFee: 101200, annualFee: 36420, oneTimeDiscount: '12%', yearlyDiscount: '5%' }, loan: { semesterFee: 19200, oneTimeFee: 109250, annualFee: 37190, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 2, type: 'UG', programName: 'BA-VERNACULAR', direct: { semesterFee: 0, oneTimeFee: 90000, annualFee: 30000, oneTimeDiscount: '0%', yearlyDiscount: '0%' }, loan: { semesterFee: 0, oneTimeFee: 90000, annualFee: 30000, oneTimeDiscount: '0%', yearlyDiscount: '0%' } },
  { sn: 3, type: 'UG', programName: 'BA-JMC', direct: { semesterFee: 31700, oneTimeFee: 167200, annualFee: 60170, oneTimeDiscount: '12%', yearlyDiscount: '5%' }, loan: { semesterFee: 31700, oneTimeFee: 180500, annualFee: 61440, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 4, type: 'UG', programName: 'BBA', direct: { semesterFee: 33200, oneTimeFee: 175120, annualFee: 63020, oneTimeDiscount: '12%', yearlyDiscount: '5%' }, loan: { semesterFee: 33200, oneTimeFee: 189050, annualFee: 64350, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 5, type: 'UG', programName: 'BBA-HCLTECH_DATA_ANALYTICS', direct: { semesterFee: 41700, oneTimeFee: 220000, annualFee: 79170, oneTimeDiscount: '12%', yearlyDiscount: '5%' }, loan: { semesterFee: 41700, oneTimeFee: 237500, annualFee: 80840, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 6, type: 'UG', programName: 'BBA-KPMG_BAP', direct: { semesterFee: 38400, oneTimeFee: 202400, annualFee: 72840, oneTimeDiscount: '12%', yearlyDiscount: '5%' }, loan: { semesterFee: 38400, oneTimeFee: 218500, annualFee: 74370, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 7, type: 'UG', programName: 'BBA-LENSKART', direct: { semesterFee: 45900, oneTimeFee: 242000, annualFee: 87090, oneTimeDiscount: '12%', yearlyDiscount: '5%' }, loan: { semesterFee: 45900, oneTimeFee: 261250, annualFee: 88920, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 8, type: 'UG', programName: 'BCOM', direct: { semesterFee: 19200, oneTimeFee: 101200, annualFee: 36420, oneTimeDiscount: '12%', yearlyDiscount: '5%' }, loan: { semesterFee: 19200, oneTimeFee: 109250, annualFee: 37190, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 9, type: 'UG', programName: 'BCOM-ACCA', direct: { semesterFee: 45900, oneTimeFee: 242000, annualFee: 87090, oneTimeDiscount: '12%', yearlyDiscount: '5%' }, loan: { semesterFee: 45900, oneTimeFee: 261250, annualFee: 88920, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 10, type: 'UG', programName: 'BCOM-HONS', direct: { semesterFee: 29200, oneTimeFee: 154000, annualFee: 55420, oneTimeDiscount: '12%', yearlyDiscount: '5%' }, loan: { semesterFee: 29200, oneTimeFee: 166250, annualFee: 56590, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 11, type: 'UG', programName: 'BCOM-VERNACULAR', direct: { semesterFee: 0, oneTimeFee: 90000, annualFee: 30000, oneTimeDiscount: '0%', yearlyDiscount: '0%' }, loan: { semesterFee: 0, oneTimeFee: 90000, annualFee: 30000, oneTimeDiscount: '0%', yearlyDiscount: '0%' } },
  { sn: 12, type: 'UG', programName: 'BCA', direct: { semesterFee: 29200, oneTimeFee: 154000, annualFee: 55420, oneTimeDiscount: '12%', yearlyDiscount: '5%' }, loan: { semesterFee: 29200, oneTimeFee: 166250, annualFee: 56590, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 13, type: 'UG', programName: 'BCA-HCLTECH_DATA_ENGINEERING', direct: { semesterFee: 41700, oneTimeFee: 220000, annualFee: 79170, oneTimeDiscount: '12%', yearlyDiscount: '5%' }, loan: { semesterFee: 41700, oneTimeFee: 237500, annualFee: 80840, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 14, type: 'UG', programName: 'BCA-HCLTECH_SOFTWARE_ENGINEERING', direct: { semesterFee: 41700, oneTimeFee: 220000, annualFee: 79170, oneTimeDiscount: '12%', yearlyDiscount: '5%' }, loan: { semesterFee: 41700, oneTimeFee: 237500, annualFee: 80840, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 15, type: 'UG', programName: 'BCA-TCSION_CLOUDSECURITY', direct: { semesterFee: 41700, oneTimeFee: 220000, annualFee: 79170, oneTimeDiscount: '12%', yearlyDiscount: '5%' }, loan: { semesterFee: 41700, oneTimeFee: 237500, annualFee: 80840, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 16, type: 'UG', programName: 'BCA-TCSION_DATAANALYTICS', direct: { semesterFee: 41700, oneTimeFee: 220000, annualFee: 79170, oneTimeDiscount: '12%', yearlyDiscount: '5%' }, loan: { semesterFee: 41700, oneTimeFee: 237500, annualFee: 80840, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 17, type: 'UG', programName: 'BCA-KPMG_ADE', direct: { semesterFee: 38400, oneTimeFee: 202400, annualFee: 72840, oneTimeDiscount: '12%', yearlyDiscount: '5%' }, loan: { semesterFee: 38400, oneTimeFee: 218500, annualFee: 74370, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 18, type: 'UG', programName: 'BCA-FINTECH', direct: { semesterFee: 45900, oneTimeFee: 242000, annualFee: 87090, oneTimeDiscount: '12%', yearlyDiscount: '5%' }, loan: { semesterFee: 45900, oneTimeFee: 261250, annualFee: 88920, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 19, type: 'PG', programName: 'MA-JMC', direct: { semesterFee: 47500, oneTimeFee: 174800, annualFee: 90250, oneTimeDiscount: '8%', yearlyDiscount: '5%' }, loan: { semesterFee: 47500, oneTimeFee: 180500, annualFee: 92150, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 20, type: 'PG', programName: 'MA-PPG', direct: { semesterFee: 37500, oneTimeFee: 138000, annualFee: 71250, oneTimeDiscount: '8%', yearlyDiscount: '5%' }, loan: { semesterFee: 37500, oneTimeFee: 142500, annualFee: 72750, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 21, type: 'PG', programName: 'MBA', direct: { semesterFee: 56300, oneTimeFee: 207000, annualFee: 106880, oneTimeDiscount: '8%', yearlyDiscount: '5%' }, loan: { semesterFee: 56300, oneTimeFee: 213750, annualFee: 109130, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 22, type: 'PG', programName: 'MBA-ACCA', direct: { semesterFee: 82300, oneTimeFee: 302680, annualFee: 156280, oneTimeDiscount: '8%', yearlyDiscount: '5%' }, loan: { semesterFee: 82300, oneTimeFee: 312550, annualFee: 159570, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 23, type: 'PG', programName: 'MBA - DUAL SPECIALIZATION', direct: { semesterFee: 82300, oneTimeFee: 302680, annualFee: 156280, oneTimeDiscount: '8%', yearlyDiscount: '5%' }, loan: { semesterFee: 82300, oneTimeFee: 312550, annualFee: 159570, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 24, type: 'PG', programName: 'MBA - HHM', direct: { semesterFee: 82300, oneTimeFee: 302680, annualFee: 156280, oneTimeDiscount: '8%', yearlyDiscount: '5%' }, loan: { semesterFee: 82300, oneTimeFee: 312550, annualFee: 159570, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 25, type: 'PG', programName: 'MBA -LENSKART', direct: { semesterFee: 68800, oneTimeFee: 253000, annualFee: 130630, oneTimeDiscount: '8%', yearlyDiscount: '5%' }, loan: { semesterFee: 68800, oneTimeFee: 261250, annualFee: 133380, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 26, type: 'PG', programName: 'MCOM-FM', direct: { semesterFee: 37500, oneTimeFee: 138000, annualFee: 71250, oneTimeDiscount: '8%', yearlyDiscount: '5%' }, loan: { semesterFee: 37500, oneTimeFee: 142500, annualFee: 72750, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 27, type: 'PG', programName: 'MCA', direct: { semesterFee: 49800, oneTimeFee: 183080, annualFee: 94530, oneTimeDiscount: '8%', yearlyDiscount: '5%' }, loan: { semesterFee: 49800, oneTimeFee: 189050, annualFee: 96520, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 28, type: 'PG', programName: 'MCA-HCLTECH_CYBERSECURITY', direct: { semesterFee: 68800, oneTimeFee: 253000, annualFee: 130630, oneTimeDiscount: '8%', yearlyDiscount: '5%' }, loan: { semesterFee: 68800, oneTimeFee: 261250, annualFee: 133380, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 29, type: 'PG', programName: 'MCA-HCLTECH_SOFTWARE_ENGINEERING', direct: { semesterFee: 68800, oneTimeFee: 253000, annualFee: 130630, oneTimeDiscount: '8%', yearlyDiscount: '5%' }, loan: { semesterFee: 68800, oneTimeFee: 261250, annualFee: 133380, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 30, type: 'PG', programName: 'MCA-TCSION_ARVR', direct: { semesterFee: 68800, oneTimeFee: 253000, annualFee: 130630, oneTimeDiscount: '8%', yearlyDiscount: '5%' }, loan: { semesterFee: 68800, oneTimeFee: 261250, annualFee: 133380, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 31, type: 'PG', programName: 'MCA-TCSION_ML', direct: { semesterFee: 68800, oneTimeFee: 253000, annualFee: 130630, oneTimeDiscount: '8%', yearlyDiscount: '5%' }, loan: { semesterFee: 68800, oneTimeFee: 261250, annualFee: 133380, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 32, type: 'PG', programName: 'MCA-FINTECH', direct: { semesterFee: 68800, oneTimeFee: 253000, annualFee: 130630, oneTimeDiscount: '8%', yearlyDiscount: '5%' }, loan: { semesterFee: 68800, oneTimeFee: 261250, annualFee: 133380, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 33, type: 'PG', programName: 'MSC-DATASCIENCE', direct: { semesterFee: 68800, oneTimeFee: 253000, annualFee: 130630, oneTimeDiscount: '8%', yearlyDiscount: '5%' }, loan: { semesterFee: 68800, oneTimeFee: 261250, annualFee: 133380, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 34, type: 'UG - PG', programName: 'BBA - MBA', direct: { semesterFee: 67200, oneTimeFee: 370570, annualFee: 127560, oneTimeDiscount: '8%', yearlyDiscount: '5%' }, loan: { semesterFee: 67200, oneTimeFee: 382660, annualFee: 130240, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 35, type: 'UG - PG', programName: 'BCOM - MBA', direct: { semesterFee: 53900, oneTimeFee: 297160, annualFee: 102290, oneTimeDiscount: '8%', yearlyDiscount: '5%' }, loan: { semesterFee: 53900, oneTimeFee: 306850, annualFee: 104440, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 36, type: 'UG - PG', programName: 'BCA - MCA', direct: { semesterFee: 59300, oneTimeFee: 326870, annualFee: 112510, oneTimeDiscount: '8%', yearlyDiscount: '5%' }, loan: { semesterFee: 59300, oneTimeFee: 337530, annualFee: 114880, oneTimeDiscount: '5%', yearlyDiscount: '3%' } },
  { sn: 37, type: 'Certificate', programName: 'BFP', direct: { semesterFee: 0, oneTimeFee: 49000, annualFee: 0, oneTimeDiscount: '0%', yearlyDiscount: '0%' }, loan: { semesterFee: 0, oneTimeFee: 49000, annualFee: 0, oneTimeDiscount: '0%', yearlyDiscount: '0%' } }
];

export interface DYPatilProgramFee {
  programName: string;
  duration: string;
  indian: {
    semesters: (number | string)[];
    total: number;
    total4Year?: number;
  };
  international: {
    semesters: (number | string)[];
    total: number;
    total4Year?: number;
  };
  scholarship?: string;
}

export const dyPatilDetailedFees: DYPatilProgramFee[] = [
  {
    programName: 'Online BBA (Bachelor of Business Administration)',
    duration: '3 / 4 Years',
    indian: {
      semesters: [35000, 35000, 30000, 30000, 15400, '----', 32000, 15000],
      total: 145400,
      total4Year: 192400
    },
    international: {
      semesters: [600, 600, 600, 600, 400, '----', 500, 400],
      total: 2800,
      total4Year: 3700
    },
    scholarship: 'A scholarship of ₹5,000/- will be offered to BBA students who will make payment of full fee in two transactions within 15 days.'
  },
  {
    programName: 'Online MBA (Master of Business Administration)',
    duration: '2 Years',
    indian: {
      semesters: [50000, 50000, 45000, 44400],
      total: 189400
    },
    international: {
      semesters: [1000, 1000, 800, 800],
      total: 3600
    },
    scholarship: 'A scholarship of ₹10,000/- will be offered to MBA students who will make payment of full fee in single or two transactions within 15 days.'
  },
  {
    programName: 'Online MBA for Working Professionals',
    duration: '2 Years',
    indian: {
      semesters: [75000, 75000, 50000, 50000],
      total: 250000
    },
    international: {
      semesters: [1500, 1500, 1000, 780],
      total: 4780
    },
    scholarship: 'A scholarship of ₹10,000/- will be offered to MBA students who will make payment of full fee in single or two transactions within 15 days.'
  },
  {
    programName: 'Online MCA (Master of Computer Applications)',
    duration: '2 Years',
    indian: {
      semesters: [40000, 40000, 30000, 30000],
      total: 140000
    },
    international: {
      semesters: [750, 750, 600, 600],
      total: 2700
    }
  },
  {
    programName: 'Certificate Programme in Digital Marketing',
    duration: '6 Months',
    indian: {
      semesters: [],
      total: 28000
    },
    international: {
      semesters: [],
      total: 625
    }
  },
  {
    programName: 'Certificate Programme in Hospital & Health Care Management (HAHM)',
    duration: '6 Months',
    indian: {
      semesters: [],
      total: 28000
    },
    international: {
      semesters: [],
      total: 625
    }
  }
];

export interface DPUNaviMumbaiFeeDetail {
  sn: number;
  course: string;
  specialisation: string;
  regFee: number;
  examFee: number;
  semFee: number;
  yearlyFee: number;
  oneTime: number;
}

export const dpuNaviMumbaiFees: DPUNaviMumbaiFeeDetail[] = [
  { sn: 1, course: 'BBA', specialisation: 'General', regFee: 1100, examFee: 0, semFee: 22000, yearlyFee: 45000, oneTime: 130000 },
  { sn: 2, course: 'BBA', specialisation: 'Hospital Management', regFee: 1100, examFee: 0, semFee: 45000, yearlyFee: 87500, oneTime: 175000 },
  { sn: 3, course: 'BBA', specialisation: 'Investment Banking', regFee: 1100, examFee: 0, semFee: 45000, yearlyFee: 87500, oneTime: 175000 },
  { sn: 4, course: 'BBA - PLUS', specialisation: 'General', regFee: 1100, examFee: 0, semFee: 27000, yearlyFee: 55000, oneTime: 160000 },
  { sn: 5, course: 'MBA', specialisation: 'General', regFee: 1500, examFee: 0, semFee: 45000, yearlyFee: 87500, oneTime: 175000 },
  { sn: 6, course: 'MBA - PLUS', specialisation: 'General', regFee: 1500, examFee: 0, semFee: 55000, yearlyFee: 107500, oneTime: 215000 },
  { sn: 7, course: 'BCA', specialisation: 'General', regFee: 1100, examFee: 0, semFee: 22000, yearlyFee: 44000, oneTime: 132000 },
  { sn: 8, course: 'MCA', specialisation: 'General', regFee: 1500, examFee: 0, semFee: 35000, yearlyFee: 70000, oneTime: 140000 }
];

export interface JaypeeFee {
  sn: number;
  program: string;
  totalSemesters: string;
  semesterFee: number;
  annualFee: number | string;
  fullCourseFee: number;
  applicationFee: number;
  examFeePerSem: number;
}

export const jaypeeFees: JaypeeFee[] = [
  { sn: 1, program: 'BBA', totalSemesters: '-', semesterFee: 24000, annualFee: 47000, fullCourseFee: 139000, applicationFee: 1000, examFeePerSem: 1500 },
  { sn: 2, program: 'MBA', totalSemesters: '-', semesterFee: 44500, annualFee: 88000, fullCourseFee: 175000, applicationFee: 1000, examFeePerSem: 1500 },
  { sn: 3, program: 'BCA', totalSemesters: '6', semesterFee: 18333, annualFee: 'N/A', fullCourseFee: 119998, applicationFee: 1000, examFeePerSem: 1500 },
  { sn: 4, program: 'MCA', totalSemesters: '4', semesterFee: 23333, annualFee: 'N/A', fullCourseFee: 99996, applicationFee: 1000, examFeePerSem: 1500 },
];

export interface JaypeeEmi {
  sn: number;
  program: string;
  paymentPlan: string;
  amountPerEmi: number;
  noOfEmis: number;
}

export const jaypeeEmi: JaypeeEmi[] = [
  { sn: 1, program: 'BBA', paymentPlan: 'Semester Fee', amountPerEmi: 4000, noOfEmis: 6 },
  { sn: 2, program: 'BBA', paymentPlan: 'Annual Fee', amountPerEmi: 4700, noOfEmis: 10 },
  { sn: 3, program: 'BBA', paymentPlan: 'Full Course Fee', amountPerEmi: 7723, noOfEmis: 18 },
  { sn: 4, program: 'MBA', paymentPlan: 'Semester Fee', amountPerEmi: 7417, noOfEmis: 6 },
  { sn: 5, program: 'MBA', paymentPlan: 'Annual Fee', amountPerEmi: 8800, noOfEmis: 10 },
  { sn: 6, program: 'MBA', paymentPlan: 'Full Course Fee', amountPerEmi: 9723, noOfEmis: 18 },
];
