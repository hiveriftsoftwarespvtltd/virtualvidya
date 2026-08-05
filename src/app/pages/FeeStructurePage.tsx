import { useParams, Link } from 'react-router';
import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { 
  ArrowLeft, 
  IndianRupee, 
  Calendar,
  CreditCard,
  CheckCircle,
  Info,
  Download
} from 'lucide-react';
import { universities, universityDetailedFees, FeeDetail, amityDetailedFees, AmityFeeDetail, dyPatilDetailedFees, dpuNaviMumbaiFees, jaypeeFees, jaypeeEmi } from '../data/universities';

// Generate URL-friendly slug from university name
function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function FeeStructurePage() {
  const { slug } = useParams<{ slug: string }>();
  const [paymentMode, setPaymentMode] = useState<'direct' | 'loan'>('direct');
  const [studentCategory, setStudentCategory] = useState<'indian' | 'international'>('indian');
  const [dpuFeePlan, setDpuFeePlan] = useState<'standard' | 'semester'>('standard');
  
  // Find university by matching slug
  const university = universities.find(
    (uni) => 
      generateSlug(uni.name) === slug || 
      uni.id === slug || 
      generateSlug(uni.id) === slug ||
      slug?.startsWith(uni.id) ||
      uni.id.startsWith(slug || '')
  );

  if (!university) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">University Not Found</h1>
          <p className="text-gray-600 mb-8">The university you're looking for doesn't exist.</p>
          <Button asChild className="bg-[#2B5BA6] hover:bg-[#1E4278]">
            <Link to="/colleges">Browse All Universities</Link>
          </Button>
        </div>
      </div>
    );
  }

  // Calculate detailed program fees dynamically based on selected university
  const isAmity = university.id === 'amity';
  const isSMU = university.id === 'sikkim-manipal';
  const isManipal = university.id === 'manipal';
  const isSharda = university.id === 'sharda-online';
  const isUU = university.id === 'uttaranchal';
  const isAmrita = university.id === 'amrita-online';
  const isDYPatil = university.id === 'dy-patil';
  const isLPU = slug === 'lpu-online';
  const isChandigarh = slug === 'chandigarh-online';
  const isNMIMS = slug === 'nmims-online';
  const isVIT = slug === 'vit-online';
  const isGEU = university.id === 'geu-online';
  const isADTU = university.id === 'adtu-online';
  const isVGU = university.id === 'vgu-online';
  const isDPUPune = slug === 'dpu-pune-online';
  const isAndhra = university.id === 'andhra-university-online';
  const isParul = university.id === 'parul-university-online';
  const isBennett = university.id === 'bennett-university-online';
  const isAlliance = university.id === 'alliance-university-online';
  const isUpes = university.id === 'upes-online-university';
  const isChrist = university.id === 'christ-university-online';
  const isShoolini = university.id === 'shoolini';
  const isJaypee = university.id === 'jaypee-online';

  const christFees = [
    { program: 'BCom (3 Years)', totalFee: '₹1,60,000', installments: [
      { year: 'Year 1 (Sem 1 & 2)', amount: '₹50,635' },
      { year: 'Year 2 (Sem 3 & 4)', amount: '₹53,300' },
      { year: 'Year 3 (Sem 5 & 6)', amount: '₹56,065' }
    ]},
    { program: 'BCA (3 Years)', totalFee: '₹1,75,000', installments: [
      { year: 'Year 1 (Sem 1 & 2)', amount: '₹55,485' },
      { year: 'Year 2 (Sem 3 & 4)', amount: '₹58,300' },
      { year: 'Year 3 (Sem 5 & 6)', amount: '₹61,215' }
    ]},
    { program: 'MCA (2 Years)', totalFee: '₹2,30,000', installments: [
      { year: 'Year 1 (Sem 1 & 2)', amount: '₹1,09,250' },
      { year: 'Year 2 (Sem 3 & 4)', amount: '₹1,20,750' }
    ]},
    { program: 'MA (English with Communication Studies) (2 Years)', totalFee: '₹75,000', installments: [
      { year: 'Year 1 (Sem 1 & 2)', amount: '₹36,625' },
      { year: 'Year 2 (Sem 3 & 4)', amount: '₹39,375' }
    ]},
    { program: 'MA (Applied Economics) (2 Years)', totalFee: '₹1,00,000', installments: [
      { year: 'Year 1 (Sem 1 & 2)', amount: '₹45,000' },
      { year: 'Year 2 (Sem 3 & 4)', amount: '₹55,000' }
    ]},
    { program: 'MSc (Data Science) (2 Years)', totalFee: '₹2,50,000', installments: [
      { year: 'Year 1 (Sem 1 & 2)', amount: '₹1,18,750' },
      { year: 'Year 2 (Sem 3 & 4)', amount: '₹1,31,250' }
    ]},
    { program: 'MSc (Artificial Intelligence & Machine Learning) (2 Years)', totalFee: '₹2,75,000', installments: [
      { year: 'Year 1 (Sem 1 & 2)', amount: '₹1,30,625' },
      { year: 'Year 2 (Sem 3 & 4)', amount: '₹1,44,375' }
    ]}
  ];

  const christOtherFees = [
    { feeType: 'Application Fee', amount: '₹1,500 + GST' },
    { feeType: 'Admission Fee', amount: '₹5,000' },
    { feeType: 'Examination Fee', amount: '₹3,000 per year' }
  ];

  const upesFees = [
    { sNo: 1, program: 'MBA', spec: 'MBA- Power', fee: '₹ 2,20,000' },
    { sNo: 2, program: 'MBA', spec: 'MBA Oil and Gas Management', fee: '₹ 2,20,000' },
    { sNo: 3, program: 'MBA', spec: 'MBA-LSCM - Logistics Supply Chain Management', fee: '₹ 1,95,000' },
    { sNo: 4, program: 'MBA', spec: 'MBA Operations Management', fee: '₹ 1,75,000' },
    { sNo: 5, program: 'MBA', spec: 'MBA Finance Management', fee: '₹ 1,75,000' },
    { sNo: 6, program: 'MBA', spec: 'MBA Human Resource Management', fee: '₹ 1,75,000' },
    { sNo: 7, program: 'MBA', spec: 'MBA- International Business', fee: '₹ 1,75,000' },
    { sNo: 8, program: 'MBA', spec: 'MBA- Marketing Management', fee: '₹ 1,75,000' },
    { sNo: 9, program: 'MBA', spec: 'MBA -Digital Business', fee: '₹ 1,75,000' },
    { sNo: 10, program: 'MBA', spec: 'MBA Infrastructure Management', fee: '₹ 1,75,000' },
    { sNo: 11, program: 'MBA', spec: 'MBA in Business Analytics', fee: '₹ 1,75,000' },
    { sNo: 12, program: 'Certificate', spec: 'Renewable Energy', fee: '₹ 95,000' },
    { sNo: 13, program: 'Certificate', spec: 'Industrial Safety', fee: '₹ 75,000' },
    { sNo: 14, program: 'Certificate', spec: 'Oil and Gas Management', fee: '₹ 90,000' },
    { sNo: 15, program: 'Certificate', spec: 'Logistics & Supply Chain Management', fee: '₹ 85,000' },
    { sNo: 16, program: 'Certificate', spec: 'AI & ML (Hybrid)', fee: '₹ 1,05,000' },
    { sNo: 17, program: 'Certificate', spec: 'AI & ML (Self-Paced)', fee: '₹ 62,000' },
    { sNo: 18, program: 'Certificate', spec: 'Data Science (Hybrid)', fee: '₹ 84,000' },
    { sNo: 19, program: 'Certificate', spec: 'Data Science (Self-Paced)', fee: '₹ 50,000' },
    { sNo: 20, program: 'Certificate', spec: 'Data Analytics (Hybrid)', fee: '₹ 60,000' },
    { sNo: 21, program: 'Certificate', spec: 'Data Analytics (Self-Paced)', fee: '₹ 42,000' },
    { sNo: 22, program: 'Certificate', spec: 'Marketing Management', fee: '₹ 75,000' },
    { sNo: 23, program: 'Certificate', spec: 'Financial Management', fee: '₹ 75,000' },
    { sNo: 24, program: 'Certificate', spec: 'Operations Management', fee: '₹ 75,000' },
    { sNo: 25, program: 'Certificate', spec: 'Human Resource Management', fee: '₹ 75,000' },
    { sNo: 26, program: 'Certificate', spec: 'Air Business Management', fee: '₹ 75,000' },
    { sNo: 27, program: 'Certificate', spec: 'International Business', fee: '₹ 75,000' },
    { sNo: 28, program: 'Certificate', spec: 'Power Management', fee: '₹ 85,000' },
    { sNo: 29, program: 'Certificate', spec: 'Project Management', fee: '₹ 25,000' },
    { sNo: 30, program: 'BBA', spec: 'Operation Management', fee: '₹ 1,50,000' },
    { sNo: 31, program: 'BBA', spec: 'Financial Management', fee: '₹ 1,50,000' },
    { sNo: 32, program: 'BBA', spec: 'Human Resource Management', fee: '₹ 1,50,000' },
    { sNo: 33, program: 'BBA', spec: 'Marketing Management', fee: '₹ 1,50,000' },
    { sNo: 34, program: 'MCA', spec: 'Artificail Intelligence and Machine Learning', fee: '₹ 1,70,000' },
    { sNo: 35, program: 'MCA', spec: 'Cyber Security and Forensics', fee: '₹ 1,70,000' },
    { sNo: 36, program: 'MCA', spec: 'Data Science', fee: '₹ 1,70,000' },
    { sNo: 37, program: 'BCA', spec: 'New Age Technology', fee: '₹ 1,50,000' },
    { sNo: 38, program: 'BCA', spec: 'Could Computing& Cyber Security', fee: '₹ 1,50,000' },
    { sNo: 39, program: 'BCA', spec: 'Data Analytics', fee: '₹ 1,50,000' }
  ];

  const alliancePrograms = [
    { program: 'MBA', regFee: 5000, examFee: 5000, tuition: 160000, total: 175000 },
    { program: 'BBA', regFee: 5000, examFee: 3000, tuition: 126000, total: 140000 },
    { program: 'B. Com', regFee: 5000, examFee: 3000, tuition: 76000, total: 90000 }
  ];

  const allianceIntl = [
    { program: 'MBA', feeType: 'Registration Fee', domestic: '₹5,000', intl: '$100' },
    { program: 'MBA', feeType: 'Exam Fee (Per Year)', domestic: '₹5,000', intl: '$100' },
    { program: 'BBA', feeType: 'Registration Fee', domestic: '₹5,000', intl: '$100' },
    { program: 'BBA', feeType: 'Exam Fee (Per Year)', domestic: '₹3,000', intl: '$50' },
    { program: 'B.Com (General & Honors)', feeType: 'Registration Fee', domestic: '₹5,000', intl: '$100' },
    { program: 'B.Com (General & Honors)', feeType: 'Exam Fee (Per Year)', domestic: '₹3,000', intl: '$50' }
  ];

  const allianceScholarships = [
    { type: 'Full fees (on time)', bbaRebate: '10%', bbaDed: '₹12,600', bbaAmt: '₹1,13,400', bcomRebate: '10%', bcomDed: '₹7,600', bcomAmt: '₹68,400', mbaRebate: '10%', mbaDed: '₹16,000', mbaAmt: '₹1,44,000', conditions: 'Payment', subType: 'One time' },
    { type: 'Sibling fees (on time)', bbaRebate: '2%', bbaDed: '₹2,520', bbaAmt: '₹1,23,480', bcomRebate: '2%', bcomDed: '₹1,520', bcomAmt: '₹74,480', mbaRebate: '2%', mbaDed: '₹3,200', mbaAmt: '₹1,56,800', conditions: 'Enrollment Number', subType: 'Add On' },
    { type: 'Servicemen / Ex-servicemen family', bbaRebate: '3%', bbaDed: '₹3,780', bbaAmt: '₹1,22,220', bcomRebate: '3%', bcomDed: '₹2,280', bcomAmt: '₹73,720', mbaRebate: '3%', mbaDed: '₹4,800', mbaAmt: '₹1,55,200', conditions: 'Service Certificate / Ration Card', subType: 'Add On' },
    { type: 'Gallantry Awardee family', bbaRebate: '5%', bbaDed: '₹6,300', bbaAmt: '₹1,19,700', bcomRebate: '5%', bcomDed: '₹3,800', bcomAmt: '₹72,200', mbaRebate: '5%', mbaDed: '₹8,000', mbaAmt: '₹1,52,000', conditions: 'Award Certificate', subType: 'Add On' },
    { type: 'AU Alumni Scholarship', bbaRebate: '10%', bbaDed: '₹12,600', bbaAmt: '₹1,13,400', bcomRebate: '10%', bcomDed: '₹7,600', bcomAmt: '₹68,400', mbaRebate: '10%', mbaDed: '₹16,000', mbaAmt: '₹1,44,000', conditions: 'Enrollment Number', subType: 'Add On' },
    { type: 'AU Sports Scholarship', bbaRebate: '7.50%', bbaDed: '₹9,450', bbaAmt: '₹1,16,550', bcomRebate: '7.50%', bcomDed: '₹5,700', bcomAmt: '₹70,300', mbaRebate: '7.50%', mbaDed: '₹12,000', mbaAmt: '₹1,48,000', conditions: 'State / National players', subType: 'Add On' },
    { type: 'AU Women Empowerment Scholarship', bbaRebate: '5%', bbaDed: '₹6,300', bbaAmt: '₹1,19,700', bcomRebate: '5%', bcomDed: '₹3,800', bcomAmt: '₹72,200', mbaRebate: '5%', mbaDed: '₹8,000', mbaAmt: '₹1,52,000', conditions: 'Self declaration', subType: 'Add On' }
  ];

  const parulFees = [
    { sNo: 1, course: 'BA', specialisation: 'General', regFee: 500, examFee: 0, semester: 18500, annual: 30000, oneTime: 70000 },
    { sNo: 2, course: 'BBA', specialisation: 'General', regFee: 500, examFee: 0, semester: 18500, annual: 30000, oneTime: 70000 },
    { sNo: 3, course: 'BCA', specialisation: 'General', regFee: 500, examFee: 0, semester: 18500, annual: 30000, oneTime: 70000 },
    { sNo: 4, course: 'MA', specialisation: 'JMC', regFee: 500, examFee: 0, semester: 15000, annual: 25000, oneTime: 40000 },
    { sNo: 5, course: 'MA', specialisation: 'English Language Teaching', regFee: 500, examFee: 0, semester: 15000, annual: 25000, oneTime: 40000 },
    { sNo: 6, course: 'M.Com.', specialisation: 'General', regFee: 500, examFee: 0, semester: 15000, annual: 25000, oneTime: 40000 },
    { sNo: 7, course: 'M.Sc.', specialisation: 'Applied Mathematics', regFee: 500, examFee: 0, semester: 15000, annual: 25000, oneTime: 40000 },
    { sNo: 8, course: 'MSW', specialisation: 'General', regFee: 500, examFee: 0, semester: 15000, annual: 25000, oneTime: 40000 },
    { sNo: 9, course: 'MCA', specialisation: 'General', regFee: 500, examFee: 0, semester: 30000, annual: 50000, oneTime: 80000 },
    { sNo: 10, course: 'MBA', specialisation: 'Human Resource Management', regFee: 500, examFee: 0, semester: 37500, annual: 60000, oneTime: 99000 },
    { sNo: 11, course: 'MBA', specialisation: 'Finance Management', regFee: 500, examFee: 0, semester: 37500, annual: 60000, oneTime: 99000 },
    { sNo: 12, course: 'MBA', specialisation: 'Marketing Management', regFee: 500, examFee: 0, semester: 37500, annual: 60000, oneTime: 99000 },
    { sNo: 13, course: 'MBA', specialisation: 'Operation Management', regFee: 500, examFee: 0, semester: 37500, annual: 60000, oneTime: 99000 },
    { sNo: 14, course: 'MBA', specialisation: 'Project Management', regFee: 500, examFee: 0, semester: 37500, annual: 60000, oneTime: 99000 },
    { sNo: 15, course: 'MBA', specialisation: 'Information Technology', regFee: 500, examFee: 0, semester: 37500, annual: 60000, oneTime: 99000 },
    { sNo: 16, course: 'MBA', specialisation: 'Healthcare Management', regFee: 500, examFee: 0, semester: 37500, annual: 60000, oneTime: 99000 },
    { sNo: 17, course: 'MBA', specialisation: 'Logistics & Supply Chain Management', regFee: 500, examFee: 0, semester: 37500, annual: 60000, oneTime: 99000 },
    { sNo: 18, course: 'MBA', specialisation: 'Business Analytics', regFee: 500, examFee: 0, semester: 37500, annual: 60000, oneTime: 99000 },
    { sNo: 19, course: 'MBA', specialisation: 'Agribusiness Management', regFee: 500, examFee: 0, semester: 37500, annual: 60000, oneTime: 99000 },
    { sNo: 20, course: 'MBA', specialisation: 'Banking & Financial Services', regFee: 500, examFee: 0, semester: 37500, annual: 60000, oneTime: 99000 },
    { sNo: 21, course: 'MBA', specialisation: 'Digital Marketing & Sales Management', regFee: 500, examFee: 0, semester: 37500, annual: 60000, oneTime: 99000 },
    { sNo: 22, course: 'MBA', specialisation: 'International Trade & Business', regFee: 500, examFee: 0, semester: 37500, annual: 60000, oneTime: 99000 },
    { sNo: 23, course: 'MBA', specialisation: 'Entrepreneurship & Innovation Development', regFee: 500, examFee: 0, semester: 37500, annual: 60000, oneTime: 99000 },
    { sNo: 24, course: 'MBA', specialisation: 'Pharmaceutical Management', regFee: 500, examFee: 0, semester: 37500, annual: 60000, oneTime: 99000 },
    { sNo: 25, course: 'MBA', specialisation: 'Family Managed Business', regFee: 500, examFee: 0, semester: 37500, annual: 60000, oneTime: 99000 },
    { sNo: 26, course: 'MBA', specialisation: 'Public Policy', regFee: 500, examFee: 0, semester: 37500, annual: 60000, oneTime: 99000 },
    { sNo: 27, course: 'MBA', specialisation: 'Retail Management', regFee: 500, examFee: 0, semester: 37500, annual: 60000, oneTime: 99000 },
    { sNo: 28, course: 'MBA', specialisation: 'Tourism & Event Management', regFee: 500, examFee: 0, semester: 37500, annual: 60000, oneTime: 99000 },
    { sNo: 29, course: 'MBA', specialisation: 'Forensic Accounting & Corporate Fraud Investigation', regFee: 500, examFee: 0, semester: 37500, annual: 60000, oneTime: 99000 },
    { sNo: 30, course: 'MBA', specialisation: 'Management Marketing', regFee: 500, examFee: 0, semester: 37500, annual: 60000, oneTime: 99000 }
  ];

  // Fallback generator for other universities
  const getDetailedFees = (uni: typeof university): FeeDetail[] => {
    if (!uni) return [];
    if (universityDetailedFees[uni.id]) {
      return universityDetailedFees[uni.id];
    }
    
    const defaultPrograms = [
      { name: 'MBA (Master of Business Administration)', duration: '2 Years' },
      { name: 'BCA (Bachelor of Computer Applications)', duration: '3 Years' },
      { name: 'MCA (Master of Computer Applications)', duration: '2 Years' }
    ];
    
    return defaultPrograms.map((prog, index) => {
      const isPostGrad = prog.duration === '2 Years';
      const baseFeePerYear = isPostGrad 
        ? Math.round(uni.feesMax / 2) 
        : Math.round(uni.feesMin / 3);
      
      const tuitionFee = baseFeePerYear - 5000;
      const examFee = 4000;
      const regFee = 1200;
      const alumniFee = 1000;
      
      const years = isPostGrad ? 2 : 3;
      const totalFee = regFee + (tuitionFee * years) + (examFee * years) + alumniFee;
      
      return {
        sn: index + 1,
        programName: prog.name,
        registrationFee: regFee,
        tuitionFeePerYear: tuitionFee,
        examinationFeePerYear: examFee,
        alumniFee: alumniFee,
        totalProgramFee: totalFee,
        duration: prog.duration
      };
    });
  };

  const currentDetailedFees = (!isAmity && !isDYPatil) ? getDetailedFees(university) : [];

  // Calculate average fee dynamically from program data
  let avgFee = 0;
  if (isAmity) {
    const feesList = amityDetailedFees.map(f => paymentMode === 'loan' ? f.loan.oneTimeFee : f.direct.oneTimeFee).filter(f => f > 0);
    avgFee = feesList.length > 0 ? Math.round(feesList.reduce((sum, val) => sum + val, 0) / feesList.length) : (university.feesMin + university.feesMax) / 2;
  } else if (isDYPatil) {
    avgFee = Math.round(dyPatilDetailedFees.reduce((sum, item) => sum + item.indian.total, 0) / dyPatilDetailedFees.length);
  } else {
    avgFee = currentDetailedFees.length > 0 
      ? Math.round(currentDetailedFees.reduce((sum, item) => sum + item.totalProgramFee, 0) / currentDetailedFees.length)
      : (university.feesMin + university.feesMax) / 2;
  }
    
  const emiPerMonth = Math.round(avgFee / 24); // 24 months

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#FF7B35] to-[#E66520] text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button 
            asChild 
            variant="ghost" 
            className="text-white hover:bg-white/20 mb-4"
          >
            <Link to={`/universities/${slug}/details`}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to University Details
            </Link>
          </Button>
          
          <div className="flex items-center gap-4">
            <IndianRupee className="h-12 w-12" />
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Fee Structure</h1>
              <p className="text-orange-100">{university.name}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Fee Details */}
          <div className="lg:col-span-2 space-y-6">
            {isDPUPune ? (
              <div className="space-y-6">
                {[
                  { name: 'Online BBA (3 Years)', sem1: 35000, sem2: 35000, sem3: 30000, sem4: 30000, sem5: 15400, sem6: 0, total: 145400 },
                  { name: 'Online MBA (2 Years)', sem1: 50000, sem2: 50000, sem3: 45000, sem4: 44400, total: 189400 },
                  { name: 'Online MBA - Working Professional (2 Years)', sem1: 75000, sem2: 75000, sem3: 50000, sem4: 50000, total: 250000 },
                  { name: 'Online MCA (2 Years)', sem1: 40000, sem2: 40000, sem3: 30000, sem4: 30000, total: 140000 },
                ].map((prog) => (
                  <Card key={prog.name} className="overflow-hidden">
                    <CardHeader className="border-b border-gray-100 bg-white py-4">
                      <CardTitle className="text-lg flex items-center gap-2 text-[#2B5BA6]">
                        <IndianRupee className="h-5 w-5 text-[#FF7B35]" />
                        {prog.name} Fee Structure (Indian Civilian)
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[600px]">
                          <thead>
                            <tr className="bg-gray-50 text-gray-700 uppercase text-[11px] font-bold tracking-wider border-b border-gray-200">
                              <th className="py-3 px-4 font-bold text-gray-700 whitespace-nowrap">Semester</th>
                              <th className="py-3 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Amount (INR)</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100 text-sm">
                            <tr className="hover:bg-gray-50/50 transition-colors">
                              <td className="py-3 px-4 font-medium text-gray-700">Semester I</td>
                              <td className="py-3 px-4 text-right font-medium text-gray-700">₹{prog.sem1.toLocaleString()}</td>
                            </tr>
                            <tr className="hover:bg-gray-50/50 transition-colors">
                              <td className="py-3 px-4 font-medium text-gray-700">Semester II</td>
                              <td className="py-3 px-4 text-right font-medium text-gray-700">₹{prog.sem2.toLocaleString()}</td>
                            </tr>
                            <tr className="hover:bg-gray-50/50 transition-colors">
                              <td className="py-3 px-4 font-medium text-gray-700">Semester III</td>
                              <td className="py-3 px-4 text-right font-medium text-gray-700">₹{prog.sem3.toLocaleString()}</td>
                            </tr>
                            <tr className="hover:bg-gray-50/50 transition-colors">
                              <td className="py-3 px-4 font-medium text-gray-700">Semester IV</td>
                              <td className="py-3 px-4 text-right font-medium text-gray-700">₹{prog.sem4.toLocaleString()}</td>
                            </tr>
                            {prog.sem5 !== undefined && (
                              <tr className="hover:bg-gray-50/50 transition-colors">
                                <td className="py-3 px-4 font-medium text-gray-700">Semester V</td>
                                <td className="py-3 px-4 text-right font-medium text-gray-700">₹{prog.sem5.toLocaleString()}</td>
                              </tr>
                            )}
                            {prog.sem6 !== undefined && (
                              <tr className="hover:bg-gray-50/50 transition-colors">
                                <td className="py-3 px-4 font-medium text-gray-700">Semester VI</td>
                                <td className="py-3 px-4 text-right font-medium text-gray-700">{prog.sem6 === 0 ? '----' : `₹${prog.sem6.toLocaleString()}`}</td>
                              </tr>
                            )}
                            <tr className="bg-gray-50 hover:bg-gray-100 transition-colors">
                              <td className="py-4 px-4 font-bold text-gray-900">Total Program Fee</td>
                              <td className="py-4 px-4 text-right font-bold text-[#2B5BA6]">₹{prog.total.toLocaleString()}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                
                {/* Certificate Programs */}
                <Card className="overflow-hidden">
                  <CardHeader className="border-b border-gray-100 bg-white py-4">
                    <CardTitle className="text-lg flex items-center gap-2 text-[#2B5BA6]">
                      <IndianRupee className="h-5 w-5 text-[#FF7B35]" />
                      Certificate Programs Fee Structure
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[600px]">
                        <thead>
                          <tr className="bg-gray-50 text-gray-700 uppercase text-[11px] font-bold tracking-wider border-b border-gray-200">
                            <th className="py-3 px-4 font-bold text-gray-700 whitespace-nowrap">Program Name</th>
                            <th className="py-3 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Total Fee (INR)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm">
                          <tr className="hover:bg-gray-50/50 transition-colors">
                            <td className="py-3 px-4 font-medium text-gray-700">Certificate Programme in Digital Marketing</td>
                            <td className="py-3 px-4 text-right font-bold text-[#2B5BA6]">₹28,000</td>
                          </tr>
                          <tr className="hover:bg-gray-50/50 transition-colors">
                            <td className="py-3 px-4 font-medium text-gray-700">Certificate Programme in Hospital & Health Care Management (HAHM)</td>
                            <td className="py-3 px-4 text-right font-bold text-[#2B5BA6]">₹28,000</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>

                <div className="bg-blue-50/50 p-4 border border-blue-100 rounded-lg text-[13px] text-gray-700 space-y-2">
                  <p className="font-semibold text-blue-900">Scholarship Notes:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>A scholarship of <strong>₹10,000/-</strong> will be offered to MBA students who will make payment of full fee in single or two transactions within 15 days.</li>
                    <li>A scholarship of <strong>₹5,000/-</strong> will be offered to BBA students who will make payment of full fee in two transactions within 15 days.</li>
                  </ul>
                </div>
              </div>
            ) : isVGU ? (
              <div className="space-y-6">
                {[
                  { name: 'BA', semesterFees: 12000, scholarSemester: 10800, annualFees: 21600, scholarAnnual: 19440, fullFees: 61200, scholarFull: 55080 },
                  { name: 'BBA', semesterFees: 22000, scholarSemester: 19800, annualFees: 39600, scholarAnnual: 35640, fullFees: 112200, scholarFull: 100980 },
                  { name: 'BCA', semesterFees: 22000, scholarSemester: 19800, annualFees: 39600, scholarAnnual: 35640, fullFees: 112200, scholarFull: 100980 },
                  { name: 'MA', semesterFees: 18000, scholarSemester: 16200, annualFees: 32400, scholarAnnual: 29160, fullFees: 61200, scholarFull: 55080 },
                  { name: 'MBA', semesterFees: 37500, scholarSemester: 33750, annualFees: 67500, scholarAnnual: 60750, fullFees: 127500, scholarFull: 114750 },
                  { name: 'MCA', semesterFees: 37500, scholarSemester: 33750, annualFees: 67500, scholarAnnual: 60750, fullFees: 127500, scholarFull: 114750 },
                ].map((prog) => (
                  <Card key={prog.name} className="overflow-hidden">
                    <CardHeader className="border-b border-gray-100 bg-white py-4">
                      <CardTitle className="text-lg flex items-center gap-2 text-[#2B5BA6]">
                        <IndianRupee className="h-5 w-5 text-[#FF7B35]" />
                        {prog.name} Fee Structure & Scholarships
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[600px]">
                          <thead>
                            <tr className="bg-gray-50 text-gray-700 uppercase text-[11px] font-bold tracking-wider border-b border-gray-200">
                              <th className="py-3 px-4 font-bold text-gray-700 whitespace-nowrap">Payment Mode</th>
                              <th className="py-3 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Regular Fees</th>
                              <th className="py-3 px-4 font-bold text-right text-[#FF7B35] whitespace-nowrap">Scholarship Fees</th>
                              <th className="py-3 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Discount Applied</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100 text-sm">
                            <tr className="hover:bg-gray-50/50 transition-colors">
                              <td className="py-3 px-4 font-medium text-gray-700">Per Semester</td>
                              <td className="py-3 px-4 text-right font-medium text-gray-700">₹{prog.semesterFees.toLocaleString()}</td>
                              <td className="py-3 px-4 text-right font-bold text-[#FF7B35]">₹{prog.scholarSemester.toLocaleString()}</td>
                              <td className="py-3 px-4 text-right font-medium text-gray-500">10% Off</td>
                            </tr>
                            <tr className="hover:bg-gray-50/50 transition-colors">
                              <td className="py-3 px-4 font-medium text-gray-700">Annual Fees</td>
                              <td className="py-3 px-4 text-right font-medium text-gray-700">₹{prog.annualFees.toLocaleString()}</td>
                              <td className="py-3 px-4 text-right font-bold text-[#FF7B35]">₹{prog.scholarAnnual.toLocaleString()}</td>
                              <td className="py-3 px-4 text-right font-medium text-gray-500">10% Off</td>
                            </tr>
                            <tr className="bg-gray-50 hover:bg-gray-100 transition-colors">
                              <td className="py-4 px-4 font-bold text-gray-900">Course Full Fees</td>
                              <td className="py-4 px-4 text-right font-bold text-[#2B5BA6]">₹{prog.fullFees.toLocaleString()}</td>
                              <td className="py-4 px-4 text-right font-bold text-[#FF7B35]">₹{prog.scholarFull.toLocaleString()}</td>
                              <td className="py-4 px-4 text-right font-medium text-green-600">15% Off</td>
                            </tr>
                          </tbody>
                        </table>
                        <div className="bg-gray-50/50 p-4 border-t border-gray-100 text-[13px] text-gray-600 space-y-1">
                          <p className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 inline-block"></span>
                            Registration Fees: <span className="font-medium text-gray-900">₹1,000</span>
                          </p>
                          <p className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 inline-block"></span>
                            Examination Fees: <span className="font-medium text-gray-900">₹1,500</span> Per Semester
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : isADTU ? (
              <div className="space-y-6">
                {[
                  { name: 'BBA', semesters: 6, application: 1000, onetime: 45000, tuition: 15000, total: 90000 },
                  { name: 'BCA', semesters: 6, application: 1000, onetime: 45000, tuition: 15000, total: 90000 },
                  { name: 'MBA', semesters: 4, application: 1000, onetime: 50000, tuition: 25000, total: 100000 },
                  { name: 'MCA', semesters: 4, application: 1000, onetime: 45000, tuition: 22500, total: 90000 },
                ].map((prog) => (
                  <Card key={prog.name} className="overflow-hidden">
                    <CardHeader className="border-b border-gray-100 bg-white py-4">
                      <CardTitle className="text-lg flex items-center gap-2 text-[#2B5BA6]">
                        <IndianRupee className="h-5 w-5 text-[#FF7B35]" />
                        {prog.name} Fee Structure
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[600px]">
                          <thead>
                            <tr className="bg-gray-50 text-gray-700 uppercase text-[11px] font-bold tracking-wider border-b border-gray-200">
                              <th className="py-3 px-4 font-bold text-gray-700 whitespace-nowrap">Particulars</th>
                              <th className="py-3 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Amount (INR)</th>
                              <th className="py-3 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Frequency</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100 text-sm">
                            <tr className="hover:bg-gray-50/50 transition-colors">
                              <td className="py-3 px-4 font-medium text-gray-700">Application Fees</td>
                              <td className="py-3 px-4 text-right font-medium text-gray-700">₹{prog.application.toLocaleString()}</td>
                              <td className="py-3 px-4 text-right font-medium text-gray-500">One-time (At the time of admission)</td>
                            </tr>
                            <tr className="hover:bg-gray-50/50 transition-colors">
                              <td className="py-3 px-4 font-medium text-gray-700">One time Fees</td>
                              <td className="py-3 px-4 text-right font-medium text-gray-700">₹{prog.onetime.toLocaleString()}</td>
                              <td className="py-3 px-4 text-right font-medium text-gray-500">One-time (At the time of admission)</td>
                            </tr>
                            {Array.from({ length: prog.semesters }).map((_, i) => (
                              <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                                <td className="py-3 px-4 font-medium text-gray-700">Tuition Fee - Semester {i + 1}</td>
                                <td className="py-3 px-4 text-right font-medium text-gray-700">₹{prog.tuition.toLocaleString()}</td>
                                <td className="py-3 px-4 text-right font-medium text-gray-500">Per Semester</td>
                              </tr>
                            ))}
                            <tr className="bg-gray-50">
                              <td className="py-4 px-4 font-bold text-gray-900">Total Program Fee (Excl. App & One-time)</td>
                              <td className="py-4 px-4 text-right font-bold text-[#2B5BA6]">₹{prog.total.toLocaleString()}</td>
                              <td className="py-4 px-4 text-right text-gray-500"></td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : isGEU ? (
              <div className="space-y-6">
                {[
                  { name: 'BBA', duration: 3, tuition: 21500, exam: 1500, material: 2000, total: 25000 },
                  { name: 'B.Com Hons', duration: 3, tuition: 21500, exam: 1500, material: 2000, total: 25000 },
                  { name: 'BCA', duration: 3, tuition: 21500, exam: 1500, material: 2000, total: 25000 },
                  { name: 'MBA', duration: 2, tuition: 35000, exam: 2500, material: 2500, total: 40000 },
                  { name: 'MCA', duration: 2, tuition: 30000, exam: 2500, material: 2500, total: 35000 },
                ].map((prog) => (
                  <Card key={prog.name} className="overflow-hidden">
                    <CardHeader className="border-b border-gray-100 bg-white py-4">
                      <CardTitle className="text-lg flex items-center gap-2 text-[#2B5BA6]">
                        <IndianRupee className="h-5 w-5 text-[#FF7B35]" />
                        {prog.name} Fee Structure
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[600px]">
                          <thead>
                            <tr className="bg-gray-50 text-gray-700 uppercase text-[11px] font-bold tracking-wider border-b border-gray-200">
                              <th className="py-3 px-4 font-bold text-gray-700 whitespace-nowrap">Year</th>
                              <th className="py-3 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Tuition Fee</th>
                              <th className="py-3 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Exam Fee</th>
                              <th className="py-3 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Online Course Material</th>
                              <th className="py-3 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Total Per Year</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100 text-sm">
                            {Array.from({ length: prog.duration }).map((_, i) => (
                              <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                                <td className="py-3 px-4 font-medium text-gray-700">
                                  {i === 0 ? 'Year I' : i === 1 ? 'Year II' : 'Year III'}
                                </td>
                                <td className="py-3 px-4 text-right font-medium text-gray-700">₹{prog.tuition.toLocaleString()}</td>
                                <td className="py-3 px-4 text-right font-medium text-gray-700">₹{prog.exam.toLocaleString()}</td>
                                <td className="py-3 px-4 text-right font-medium text-gray-700">₹{prog.material.toLocaleString()}</td>
                                <td className="py-3 px-4 text-right font-semibold text-[#2B5BA6]">₹{prog.total.toLocaleString()}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : isVIT ? (
              <Card className="overflow-hidden">
                <CardHeader className="border-b border-gray-100 bg-white">
                  <CardTitle className="text-2xl flex items-center gap-2 text-[#2B5BA6]">
                    <IndianRupee className="h-6 w-6 text-[#FF7B35]" />
                    2026 Session Fee Structure
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[700px]">
                      <thead>
                        <tr className="bg-gray-50 text-gray-700 uppercase text-[11px] font-bold tracking-wider border-b border-gray-200">
                          <th className="py-4 px-4 font-bold text-gray-700 whitespace-nowrap">Details</th>
                          <th className="py-4 px-4 font-bold text-center text-gray-700 whitespace-nowrap">MBA</th>
                          <th className="py-4 px-4 font-bold text-center text-gray-700 whitespace-nowrap">MSc</th>
                          <th className="py-4 px-4 font-bold text-center text-gray-700 whitespace-nowrap">MCA</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 text-sm">
                        <tr className="hover:bg-gray-50/50 transition-colors">
                          <td className="py-4 px-4 font-medium text-gray-700">Program Fee</td>
                          <td className="py-4 px-4 text-center font-semibold text-[#2B5BA6]">₹1,80,000</td>
                          <td className="py-4 px-4 text-center font-semibold text-[#2B5BA6]">₹1,70,000</td>
                          <td className="py-4 px-4 text-center font-semibold text-[#2B5BA6]">₹1,60,000</td>
                        </tr>
                        <tr className="hover:bg-gray-50/50 transition-colors">
                          <td className="py-4 px-4 font-medium text-gray-700">Down Payment</td>
                          <td className="py-4 px-4 text-center font-semibold">₹10,000</td>
                          <td className="py-4 px-4 text-center font-semibold">₹10,000</td>
                          <td className="py-4 px-4 text-center font-semibold">₹10,000</td>
                        </tr>
                        <tr className="hover:bg-gray-50/50 transition-colors">
                          <td className="py-4 px-4 font-medium text-gray-700">Loan Amount</td>
                          <td className="py-4 px-4 text-center font-semibold">₹1,70,000</td>
                          <td className="py-4 px-4 text-center font-semibold">₹1,60,000</td>
                          <td className="py-4 px-4 text-center font-semibold">₹1,50,000</td>
                        </tr>
                        <tr className="hover:bg-gray-50/50 transition-colors">
                          <td className="py-4 px-4 font-medium text-gray-700">Tenure</td>
                          <td className="py-4 px-4 text-center font-semibold">18 Months</td>
                          <td className="py-4 px-4 text-center font-semibold">18 Months</td>
                          <td className="py-4 px-4 text-center font-semibold">18 Months</td>
                        </tr>
                        <tr className="hover:bg-gray-50/50 transition-colors">
                          <td className="py-4 px-4 font-medium text-gray-700">Amount to be disbursed</td>
                          <td className="py-4 px-4 text-center font-semibold">₹1,52,000</td>
                          <td className="py-4 px-4 text-center font-semibold">₹1,43,000</td>
                          <td className="py-4 px-4 text-center font-semibold">₹1,34,000</td>
                        </tr>
                        <tr className="hover:bg-gray-50/50 transition-colors">
                          <td className="py-4 px-4 font-medium text-gray-700">Total Fee collected by VIT</td>
                          <td className="py-4 px-4 text-center font-extrabold text-[#FF7B35] text-[15px]">₹1,62,000</td>
                          <td className="py-4 px-4 text-center font-extrabold text-[#FF7B35] text-[15px]">₹1,53,000</td>
                          <td className="py-4 px-4 text-center font-extrabold text-[#FF7B35] text-[15px]">₹1,44,000</td>
                        </tr>
                        <tr className="hover:bg-gray-50/50 transition-colors">
                          <td className="py-4 px-4 font-medium text-gray-700">EMI</td>
                          <td className="py-4 px-4 text-center font-semibold">₹9,444.4</td>
                          <td className="py-4 px-4 text-center font-semibold">₹8,888.9</td>
                          <td className="py-4 px-4 text-center font-semibold">₹8,333.3</td>
                        </tr>
                        <tr className="hover:bg-gray-50/50 transition-colors">
                          <td className="py-4 px-4 font-medium text-gray-700">Processing Fee</td>
                          <td className="py-4 px-4 text-center font-semibold">₹1,999 + GST</td>
                          <td className="py-4 px-4 text-center font-semibold">₹1,999 + GST</td>
                          <td className="py-4 px-4 text-center font-semibold">₹1,999 + GST</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            ) : isAmity ? (
              <Card className="overflow-hidden">
                <CardHeader className="border-b border-gray-100 bg-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6">
                  <div>
                    <CardTitle className="text-2xl flex items-center gap-2 text-[#2B5BA6]">
                      <IndianRupee className="h-6 w-6 text-[#FF7B35]" />
                      Program-wise Fee Structure
                    </CardTitle>
                    <p className="text-sm text-gray-500 mt-1">Select payment option to view discount structures</p>
                  </div>
                  
                  {/* Payment Mode Toggles */}
                  <div className="flex bg-gray-100 p-1 rounded-xl w-fit border border-gray-200">
                    <button
                      onClick={() => setPaymentMode('direct')}
                      className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                        paymentMode === 'direct'
                          ? 'bg-[#FF7B35] text-white shadow-sm'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      Direct Payment
                    </button>
                    <button
                      onClick={() => setPaymentMode('loan')}
                      className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                        paymentMode === 'loan'
                          ? 'bg-[#2B5BA6] text-white shadow-sm'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      Loan General
                    </button>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  {/* Discount Banner */}
                  <div className="bg-orange-50 border-b border-orange-100 px-6 py-3 text-xs text-orange-800 flex items-center gap-2 font-medium">
                    <Info className="h-4 w-4 text-[#FF7B35] flex-shrink-0" />
                    {paymentMode === 'direct' ? (
                      <span><strong>Direct Payment Offer:</strong> Get <strong>12%/8% Discount</strong> on One Time Fee and <strong>5% Discount</strong> on Yearly/Annual Fee.</span>
                    ) : (
                      <span><strong>Loan General Option:</strong> Get <strong>5% Discount</strong> on One Time Fee and <strong>3% Discount</strong> on Yearly/Annual Fee.</span>
                    )}
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[800px]">
                      <thead>
                        <tr className="bg-gray-50 text-gray-700 uppercase text-[11px] font-bold tracking-wider border-b border-gray-200">
                          <th className="py-4 px-4 font-bold text-gray-500 whitespace-nowrap">Sn.</th>
                          <th className="py-4 px-4 font-bold text-gray-700 whitespace-nowrap">Type</th>
                          <th className="py-4 px-4 font-bold text-gray-700 whitespace-nowrap">Program Name</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Semester Fee</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">One Time Fee</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Annual Fee</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 text-sm">
                        {amityDetailedFees.map((row) => {
                          const detail = paymentMode === 'loan' ? row.loan : row.direct;
                          return (
                            <tr key={row.sn} className="hover:bg-gray-50/50 transition-colors">
                              <td className="py-4 px-4 font-medium text-gray-500">{row.sn}</td>
                              <td className="py-4 px-4">
                                <span className={`inline-block px-2 py-0.5 text-[10px] font-bold rounded ${
                                  row.type === 'UG' 
                                    ? 'bg-blue-50 text-blue-700 border border-blue-100' 
                                    : row.type === 'PG'
                                    ? 'bg-purple-50 text-purple-700 border border-purple-100'
                                    : 'bg-amber-50 text-amber-700 border border-amber-100'
                                }`}>
                                  {row.type}
                                </span>
                              </td>
                              <td className="py-4 px-4 font-bold text-gray-900">{row.programName}</td>
                              <td className="py-4 px-4 text-right text-gray-700 font-semibold">
                                {detail.semesterFee > 0 ? `₹${detail.semesterFee.toLocaleString('en-IN')}` : '—'}
                              </td>
                              <td className="py-4 px-4 text-right">
                                <span className="font-extrabold text-[#FF7B35] text-[15px]">
                                  ₹{detail.oneTimeFee.toLocaleString('en-IN')}
                                </span>
                                {parseFloat(detail.oneTimeDiscount) > 0 && (
                                  <span className="block text-[10px] text-green-600 font-bold mt-0.5">
                                    ({detail.oneTimeDiscount} Off)
                                  </span>
                                )}
                              </td>
                              <td className="py-4 px-4 text-right">
                                {detail.annualFee > 0 ? (
                                  <>
                                    <span className="font-bold text-gray-900">
                                      ₹{detail.annualFee.toLocaleString('en-IN')}
                                    </span>
                                    {parseFloat(detail.yearlyDiscount) > 0 && (
                                      <span className="block text-[10px] text-green-600 font-bold mt-0.5">
                                        ({detail.yearlyDiscount} Off)
                                      </span>
                                    )}
                                  </>
                                ) : '—'}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            ) : isSMU ? (
              /* Program-wise Fees Table for Sikkim Manipal */
              <Card className="overflow-hidden">
                <CardHeader className="border-b border-gray-100 bg-white">
                  <CardTitle className="text-2xl flex items-center gap-2 text-[#2B5BA6]">
                    <IndianRupee className="h-6 w-6 text-[#FF7B35]" />
                    Program-wise Fee Structure
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[700px]">
                      <thead>
                        <tr className="bg-gray-50 text-gray-700 uppercase text-[11px] font-bold tracking-wider border-b border-gray-200">
                          <th className="py-4 px-4 font-bold text-gray-500 whitespace-nowrap">Sn.</th>
                          <th className="py-4 px-4 font-bold text-gray-700 whitespace-nowrap">Program Name</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Prospectus/Reg Fee</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Semester Fee</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Annual Fee</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Total Fee</th>
                          <th className="py-4 px-4 font-bold text-center text-gray-700 whitespace-nowrap">Duration</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 text-sm">
                        {currentDetailedFees.map((row) => (
                          <tr key={row.sn} className="hover:bg-gray-50/50 transition-colors">
                            <td className="py-4 px-4 font-medium text-gray-500">{row.sn}</td>
                            <td className="py-4 px-4 font-bold text-gray-900">{row.programName}</td>
                            <td className="py-4 px-4 text-right text-gray-700 font-medium">₹{row.registrationFee.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-right text-gray-700 font-semibold text-[#2B5BA6]">₹{row.tuitionFeePerYear.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-right text-gray-700 font-medium">₹{row.examinationFeePerYear.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-right font-extrabold text-[#FF7B35] text-[15px]">₹{row.totalProgramFee.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-center">
                              <span className="inline-block px-2.5 py-1 text-xs font-semibold rounded-full bg-blue-50 text-blue-700">
                                {row.duration}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            ) : isManipal ? (
              /* Program-wise Fees Table for Manipal Jaipur */
              <Card className="overflow-hidden">
                <CardHeader className="border-b border-gray-100 bg-white">
                  <CardTitle className="text-2xl flex items-center gap-2 text-[#2B5BA6]">
                    <IndianRupee className="h-6 w-6 text-[#FF7B35]" />
                    Program-wise Fee Structure
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[700px]">
                      <thead>
                        <tr className="bg-gray-50 text-gray-700 uppercase text-[11px] font-bold tracking-wider border-b border-gray-200">
                          <th className="py-4 px-4 font-bold text-gray-500 whitespace-nowrap">Sn.</th>
                          <th className="py-4 px-4 font-bold text-gray-700 whitespace-nowrap">Program Name</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Semester Fee</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Total Course Fee</th>
                          <th className="py-4 px-4 font-bold text-center text-gray-700 whitespace-nowrap">Duration</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 text-sm">
                        {currentDetailedFees.map((row) => (
                          <tr key={row.sn} className="hover:bg-gray-50/50 transition-colors">
                            <td className="py-4 px-4 font-medium text-gray-500">{row.sn}</td>
                            <td className="py-4 px-4 font-bold text-gray-900">{row.programName}</td>
                            <td className="py-4 px-4 text-right text-gray-700 font-semibold text-[#2B5BA6]">₹{row.tuitionFeePerYear.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-right font-extrabold text-[#FF7B35] text-[15px]">₹{row.totalProgramFee.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-center">
                              <span className="inline-block px-2.5 py-1 text-xs font-semibold rounded-full bg-blue-50 text-blue-700">
                                {row.duration}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            ) : isSharda ? (
              /* Program-wise Fees Table for Sharda Online */
              <Card className="overflow-hidden">
                <CardHeader className="border-b border-gray-100 bg-white">
                  <CardTitle className="text-2xl flex items-center gap-2 text-[#2B5BA6]">
                    <IndianRupee className="h-6 w-6 text-[#FF7B35]" />
                    Program-wise Fee Structure
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[800px]">
                      <thead>
                        <tr className="bg-gray-50 text-gray-700 uppercase text-[11px] font-bold tracking-wider border-b border-gray-200">
                          <th className="py-4 px-4 font-bold text-gray-500 whitespace-nowrap">Sn.</th>
                          <th className="py-4 px-4 font-bold text-gray-700 whitespace-nowrap">Program Name</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Prospectus/Reg Fee</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Exam Fee</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Semester Fee</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Annual Fee</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Total Fee</th>
                          <th className="py-4 px-4 font-bold text-center text-gray-700 whitespace-nowrap">Duration</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 text-sm">
                        {currentDetailedFees.map((row) => (
                          <tr key={row.sn} className="hover:bg-gray-50/50 transition-colors">
                            <td className="py-4 px-4 font-medium text-gray-500">{row.sn}</td>
                            <td className="py-4 px-4 font-bold text-gray-900">{row.programName}</td>
                            <td className="py-4 px-4 text-right text-gray-700 font-medium">₹{row.registrationFee.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-right text-gray-700 font-medium">₹{row.examinationFeePerYear.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-right text-gray-700 font-semibold text-[#2B5BA6]">₹{row.tuitionFeePerYear.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-right text-gray-700 font-medium">₹{row.alumniFee.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-right font-extrabold text-[#FF7B35] text-[15px]">₹{row.totalProgramFee.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-center">
                              <span className="inline-block px-2.5 py-1 text-xs font-semibold rounded-full bg-blue-50 text-blue-700">
                                {row.duration}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            ) : isUU ? (
              /* Program-wise Fees Table for Uttaranchal Online */
              <Card className="overflow-hidden">
                <CardHeader className="border-b border-gray-100 bg-white">
                  <CardTitle className="text-2xl flex items-center gap-2 text-[#2B5BA6]">
                    <IndianRupee className="h-6 w-6 text-[#FF7B35]" />
                    Program-wise Fee Structure
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[850px]">
                      <thead>
                        <tr className="bg-gray-50 text-gray-700 uppercase text-[11px] font-bold tracking-wider border-b border-gray-200">
                          <th className="py-4 px-4 font-bold text-gray-500 whitespace-nowrap">Sn.</th>
                          <th className="py-4 px-4 font-bold text-gray-700 whitespace-nowrap">Program Name</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Exam Fee</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Total Fee (Before Scholarship)</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Semester Fee</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Annual Fee</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">One-Time Total Fee</th>
                          <th className="py-4 px-4 font-bold text-center text-gray-700 whitespace-nowrap">Duration</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 text-sm">
                        {currentDetailedFees.map((row) => (
                          <tr key={row.sn} className="hover:bg-gray-50/50 transition-colors">
                            <td className="py-4 px-4 font-medium text-gray-500">{row.sn}</td>
                            <td className="py-4 px-4 font-bold text-gray-900">{row.programName}</td>
                            <td className="py-4 px-4 text-right text-gray-700 font-medium">₹{row.examinationFeePerYear.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-right text-gray-700 font-medium">₹{row.registrationFee.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-right text-gray-700 font-semibold text-[#2B5BA6]">₹{row.tuitionFeePerYear.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-right text-gray-700 font-medium">₹{row.alumniFee.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-right font-extrabold text-[#FF7B35] text-[15px]">₹{row.totalProgramFee.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-center">
                              <span className="inline-block px-2.5 py-1 text-xs font-semibold rounded-full bg-blue-50 text-blue-700">
                                {row.duration}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            ) : isAlliance ? (
              /* Custom Tables for Alliance University */
              <div className="space-y-8">
                {/* General Fee Structure */}
                <Card className="overflow-hidden shadow-sm border border-gray-200">
                  <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200 py-4">
                    <CardTitle className="text-xl font-bold text-[#2B5BA6]">Fee Structure 2026</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[600px]">
                        <thead>
                          <tr className="bg-gray-100 text-gray-700 uppercase text-xs font-bold tracking-wider">
                            <th className="py-3 px-4 whitespace-nowrap">Program</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap">Registration Fees</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap">Examination Fees Yearly</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap">Total Tuition fees</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap">Total fees</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm">
                          {alliancePrograms.map((item, idx) => (
                            <tr key={idx} className="hover:bg-gray-50/50">
                              <td className="py-3 px-4 font-bold text-gray-800">{item.program}</td>
                              <td className="py-3 px-4 text-right">₹{item.regFee.toLocaleString()}</td>
                              <td className="py-3 px-4 text-right">₹{item.examFee.toLocaleString()}</td>
                              <td className="py-3 px-4 text-right font-medium text-[#2B5BA6]">₹{item.tuition.toLocaleString()}</td>
                              <td className="py-3 px-4 text-right font-bold text-[#FF7B35]">₹{item.total.toLocaleString()}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>

                {/* Domestic & International */}
                <Card className="overflow-hidden shadow-sm border border-gray-200">
                  <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200 py-4">
                    <CardTitle className="text-xl font-bold text-[#2B5BA6]">Domestic & International Learners</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[600px]">
                        <thead>
                          <tr className="bg-gray-100 text-gray-700 uppercase text-xs font-bold tracking-wider">
                            <th className="py-3 px-4 whitespace-nowrap">Program</th>
                            <th className="py-3 px-4 whitespace-nowrap">Fee Type</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap">Domestic Learner (INR)</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap">International Learner (USD)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm">
                          {allianceIntl.map((item, idx) => (
                            <tr key={idx} className="hover:bg-gray-50/50">
                              <td className="py-3 px-4 font-semibold text-gray-700">{item.program}</td>
                              <td className="py-3 px-4 text-gray-600">{item.feeType}</td>
                              <td className="py-3 px-4 text-right font-medium text-[#2B5BA6]">{item.domestic}</td>
                              <td className="py-3 px-4 text-right font-medium text-[#FF7B35]">{item.intl}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>

                {/* Scholarship Matrix */}
                <Card className="overflow-hidden shadow-sm border border-gray-200">
                  <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200 py-4">
                    <CardTitle className="text-xl font-bold text-[#2B5BA6]">Scholarship Matrix</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[1200px]">
                        <thead>
                          <tr className="bg-gray-100 text-gray-700 uppercase text-[11px] font-bold tracking-wider">
                            <th className="py-3 px-4 whitespace-nowrap border-r border-gray-200">Scholarship Type</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap bg-blue-50/50">BBA % Rebate</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap bg-blue-50/50">BBA Deduction</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap bg-blue-50/50 border-r border-gray-200">BBA Amount</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap bg-orange-50/50">B.Com % Rebate</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap bg-orange-50/50">B.Com Deduction</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap bg-orange-50/50 border-r border-gray-200">B.Com Amount</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap bg-green-50/50">MBA % Rebate</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap bg-green-50/50">MBA Deduction</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap bg-green-50/50 border-r border-gray-200">MBA Amount</th>
                            <th className="py-3 px-4 whitespace-nowrap">Conditions</th>
                            <th className="py-3 px-4 whitespace-nowrap">Type</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-xs">
                          {allianceScholarships.map((item, idx) => (
                            <tr key={idx} className="hover:bg-gray-50/50">
                              <td className="py-3 px-4 font-semibold text-gray-800 border-r border-gray-200">{item.type}</td>
                              <td className="py-3 px-4 text-right text-gray-600 bg-blue-50/20">{item.bbaRebate}</td>
                              <td className="py-3 px-4 text-right text-red-500 bg-blue-50/20">{item.bbaDed}</td>
                              <td className="py-3 px-4 text-right font-medium text-[#2B5BA6] bg-blue-50/20 border-r border-gray-200">{item.bbaAmt}</td>
                              
                              <td className="py-3 px-4 text-right text-gray-600 bg-orange-50/20">{item.bcomRebate}</td>
                              <td className="py-3 px-4 text-right text-red-500 bg-orange-50/20">{item.bcomDed}</td>
                              <td className="py-3 px-4 text-right font-medium text-[#FF7B35] bg-orange-50/20 border-r border-gray-200">{item.bcomAmt}</td>
                              
                              <td className="py-3 px-4 text-right text-gray-600 bg-green-50/20">{item.mbaRebate}</td>
                              <td className="py-3 px-4 text-right text-red-500 bg-green-50/20">{item.mbaDed}</td>
                              <td className="py-3 px-4 text-right font-medium text-emerald-600 bg-green-50/20 border-r border-gray-200">{item.mbaAmt}</td>
                              
                              <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{item.conditions}</td>
                              <td className="py-3 px-4 text-gray-600 whitespace-nowrap">
                                <span className={`px-2 py-1 rounded-full text-[10px] ${item.subType === 'One time' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                                  {item.subType}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : isUpes ? (
              /* Custom Tables for UPES Online */
              <div className="space-y-8">
                <Card className="overflow-hidden shadow-sm border border-gray-200">
                  <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200 py-4">
                    <CardTitle className="text-xl font-bold text-[#2B5BA6]">Fee Structure</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[700px]">
                        <thead>
                          <tr className="bg-gray-100 text-gray-700 uppercase text-xs font-bold tracking-wider">
                            <th className="py-3 px-4 whitespace-nowrap">S.no</th>
                            <th className="py-3 px-4 whitespace-nowrap">Program</th>
                            <th className="py-3 px-4 whitespace-nowrap">Specialisation</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap">Fee</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm">
                          {upesFees.map((fee) => (
                            <tr key={fee.sNo} className="hover:bg-gray-50/50">
                              <td className="py-3 px-4 text-gray-500">{fee.sNo}</td>
                              <td className="py-3 px-4 font-semibold text-gray-800">{fee.program}</td>
                              <td className="py-3 px-4 text-gray-600">{fee.spec}</td>
                              <td className="py-3 px-4 text-right font-bold text-[#FF7B35]">{fee.fee}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : isChrist ? (
              /* Custom Tables for Christ University */
              <div className="space-y-8">
                {/* Programme Fee Structure */}
                <Card className="overflow-hidden shadow-sm border border-gray-200">
                  <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200 py-4">
                    <CardTitle className="text-xl font-bold text-[#2B5BA6]">Programme Fee Structure (EMI Options)</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[700px]">
                        <thead>
                          <tr className="bg-gray-100 text-gray-700 uppercase text-xs font-bold tracking-wider">
                            <th className="py-3 px-4 whitespace-nowrap border-b border-gray-200">Programme</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap border-b border-gray-200">Total Programme Fee</th>
                            <th className="py-3 px-4 whitespace-nowrap border-b border-gray-200">Year / Semester</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap border-b border-gray-200">Installment Amount</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm">
                          {christFees.map((fee, idx) => (
                            <React.Fragment key={idx}>
                              {fee.installments.map((inst, iIdx) => (
                                <tr key={`${idx}-${iIdx}`} className="hover:bg-gray-50/50">
                                  {iIdx === 0 && (
                                    <>
                                      <td rowSpan={fee.installments.length} className="py-3 px-4 font-bold text-gray-800 border-r border-gray-200 bg-gray-50/30 align-top">
                                        {fee.program}
                                      </td>
                                      <td rowSpan={fee.installments.length} className="py-3 px-4 text-right font-extrabold text-[#FF7B35] border-r border-gray-200 bg-gray-50/30 align-top">
                                        {fee.totalFee}
                                      </td>
                                    </>
                                  )}
                                  <td className="py-3 px-4 text-gray-600">{inst.year}</td>
                                  <td className="py-3 px-4 text-right font-medium text-[#2B5BA6]">{inst.amount}</td>
                                </tr>
                              ))}
                            </React.Fragment>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>

                {/* Other Fees */}
                <Card className="overflow-hidden shadow-sm border border-gray-200">
                  <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200 py-4">
                    <CardTitle className="text-xl font-bold text-[#2B5BA6]">Other Fees (Not Included in Programme Fee)</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[500px]">
                        <thead>
                          <tr className="bg-gray-100 text-gray-700 uppercase text-xs font-bold tracking-wider">
                            <th className="py-3 px-4 whitespace-nowrap">Fee Type</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap">Amount</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm">
                          {christOtherFees.map((fee, idx) => (
                            <tr key={idx} className="hover:bg-gray-50/50">
                              <td className="py-3 px-4 font-medium text-gray-700">{fee.feeType}</td>
                              <td className="py-3 px-4 text-right font-semibold text-gray-900">{fee.amount}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : isBennett ? (
              /* Custom Tables for Bennett University */
              <div className="space-y-8">
                <Card className="overflow-hidden shadow-sm border border-gray-200">
                  <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200 py-4">
                    <CardTitle className="text-xl font-bold text-[#2B5BA6]">Fee Structure 2026</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[500px]">
                        <thead>
                          <tr className="bg-gray-100 text-gray-700 uppercase text-xs font-bold tracking-wider">
                            <th className="py-3 px-4 whitespace-nowrap">Particulars</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap">BU - CDOE MBA</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap">BU - CDOE BBA</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm">
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-4 font-medium text-gray-700">Program Fee</td>
                            <td className="py-3 px-4 text-right text-[#FF7B35] font-semibold">₹2,10,000</td>
                            <td className="py-3 px-4 text-right text-[#FF7B35] font-semibold">₹1,50,000</td>
                          </tr>
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-4 font-medium text-gray-700">Down Payment</td>
                            <td className="py-3 px-4 text-right">₹10,000</td>
                            <td className="py-3 px-4 text-right">₹10,000</td>
                          </tr>
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-4 font-medium text-gray-700">Loan Amount</td>
                            <td className="py-3 px-4 text-right">₹2,00,000</td>
                            <td className="py-3 px-4 text-right">₹1,40,000</td>
                          </tr>
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-4 font-medium text-gray-700">Tenure</td>
                            <td className="py-3 px-4 text-right text-gray-600">24 Months</td>
                            <td className="py-3 px-4 text-right text-gray-600">24 Months</td>
                          </tr>
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-4 font-medium text-gray-700">EMI</td>
                            <td className="py-3 px-4 text-right font-medium text-[#2B5BA6]">₹8,333</td>
                            <td className="py-3 px-4 text-right font-medium text-[#2B5BA6]">₹5,833</td>
                          </tr>
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-4 font-medium text-gray-700">Processing Fee</td>
                            <td className="py-3 px-4 text-right">1% + GST</td>
                            <td className="py-3 px-4 text-right">1% + GST</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : isParul ? (
              /* Custom Tables for Parul University */
              <div className="space-y-8">
                <Card className="overflow-hidden shadow-sm border border-gray-200">
                  <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200 py-4">
                    <CardTitle className="text-xl font-bold text-[#2B5BA6]">Fee Structure</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[900px]">
                        <thead>
                          <tr className="bg-gray-100 text-gray-700 uppercase text-xs font-bold tracking-wider">
                            <th className="py-3 px-4 whitespace-nowrap">S.No</th>
                            <th className="py-3 px-4 whitespace-nowrap">Course</th>
                            <th className="py-3 px-4 whitespace-nowrap">Specialisation</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap">Prospectus / Reg Fees</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap">Exam Fees</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap">Semester</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap">Annual</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap">One Time</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm">
                          {parulFees.map((fee) => (
                            <tr key={fee.sNo} className="hover:bg-gray-50/50">
                              <td className="py-3 px-4 text-gray-500">{fee.sNo}</td>
                              <td className="py-3 px-4 font-semibold text-gray-800">{fee.course}</td>
                              <td className="py-3 px-4 text-gray-600">{fee.specialisation}</td>
                              <td className="py-3 px-4 text-right">₹{fee.regFee.toLocaleString()}</td>
                              <td className="py-3 px-4 text-right">₹{fee.examFee.toLocaleString()}</td>
                              <td className="py-3 px-4 text-right font-medium text-[#2B5BA6]">₹{fee.semester.toLocaleString()}</td>
                              <td className="py-3 px-4 text-right font-medium text-[#FF7B35]">₹{fee.annual.toLocaleString()}</td>
                              <td className="py-3 px-4 text-right font-bold text-gray-800">₹{fee.oneTime.toLocaleString()}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : isAndhra ? (
              /* Custom Tables for Andhra University */
              <div className="space-y-8">
                {/* MA Sociology Table */}
                <Card className="overflow-hidden shadow-sm border border-gray-200">
                  <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200 py-4">
                    <CardTitle className="text-xl font-bold text-[#2B5BA6]">MA Sociology</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[500px]">
                        <thead>
                          <tr className="bg-gray-100 text-gray-700 uppercase text-xs font-bold tracking-wider">
                            <th className="py-3 px-4 whitespace-nowrap">Indian Student</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap">Year 1</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap">Total</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm">
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-4 font-medium text-gray-700">Registration Fees</td>
                            <td className="py-3 px-4 text-right">₹1,000</td>
                            <td className="py-3 px-4 text-right">₹1,000</td>
                          </tr>
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-4 font-medium text-gray-700">Program Fees</td>
                            <td className="py-3 px-4 text-right">₹26,250</td>
                            <td className="py-3 px-4 text-right">₹52,500</td>
                          </tr>
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-4 font-medium text-gray-700">Examination Fees</td>
                            <td className="py-3 px-4 text-right">₹2,000</td>
                            <td className="py-3 px-4 text-right">₹4,000</td>
                          </tr>
                          <tr className="bg-blue-50 font-bold border-t border-blue-100">
                            <td className="py-3 px-4 text-[#2B5BA6]">Total</td>
                            <td className="py-3 px-4 text-right text-[#FF7B35] text-[15px]">₹29,250</td>
                            <td className="py-3 px-4 text-right text-[#FF7B35] text-[15px]">₹57,500</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>

                {/* MBA Table */}
                <Card className="overflow-hidden shadow-sm border border-gray-200">
                  <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200 py-4">
                    <CardTitle className="text-xl font-bold text-[#2B5BA6]">MBA</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[500px]">
                        <thead>
                          <tr className="bg-gray-100 text-gray-700 uppercase text-xs font-bold tracking-wider">
                            <th className="py-3 px-4 whitespace-nowrap">Semester Plan</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap">Sem 1</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap">Total</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm">
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-4 font-medium text-gray-700">Application Fees</td>
                            <td className="py-3 px-4 text-right">₹1,000</td>
                            <td className="py-3 px-4 text-right">₹1,000</td>
                          </tr>
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-4 font-medium text-gray-700">Program Fees</td>
                            <td className="py-3 px-4 text-right">₹14,300</td>
                            <td className="py-3 px-4 text-right">₹50,600</td>
                          </tr>
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-4 font-medium text-gray-700">Examination Fees</td>
                            <td className="py-3 px-4 text-right">₹1,000</td>
                            <td className="py-3 px-4 text-right">₹4,000</td>
                          </tr>
                          <tr className="bg-blue-50 font-bold border-t border-blue-100">
                            <td className="py-3 px-4 text-[#2B5BA6]">Total</td>
                            <td className="py-3 px-4 text-right text-[#FF7B35] text-[15px]">₹16,300</td>
                            <td className="py-3 px-4 text-right text-[#FF7B35] text-[15px]">₹62,200</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>

                {/* MCA Table */}
                <Card className="overflow-hidden shadow-sm border border-gray-200">
                  <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200 py-4">
                    <CardTitle className="text-xl font-bold text-[#2B5BA6]">MCA</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[500px]">
                        <thead>
                          <tr className="bg-gray-100 text-gray-700 uppercase text-xs font-bold tracking-wider">
                            <th className="py-3 px-4 whitespace-nowrap">Semester Plan</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap">Sem 1</th>
                            <th className="py-3 px-4 text-right whitespace-nowrap">Total</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm">
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-4 font-medium text-gray-700">Application Fees</td>
                            <td className="py-3 px-4 text-right">₹1,000</td>
                            <td className="py-3 px-4 text-right">₹1,000</td>
                          </tr>
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-4 font-medium text-gray-700">Program Fees</td>
                            <td className="py-3 px-4 text-right">₹17,800</td>
                            <td className="py-3 px-4 text-right">₹71,200</td>
                          </tr>
                          <tr className="hover:bg-gray-50/50">
                            <td className="py-3 px-4 font-medium text-gray-700">Examination Fees</td>
                            <td className="py-3 px-4 text-right">₹1,000</td>
                            <td className="py-3 px-4 text-right">₹4,000</td>
                          </tr>
                          <tr className="bg-blue-50 font-bold border-t border-blue-100">
                            <td className="py-3 px-4 text-[#2B5BA6]">Total</td>
                            <td className="py-3 px-4 text-right text-[#FF7B35] text-[15px]">₹19,800</td>
                            <td className="py-3 px-4 text-right text-[#FF7B35] text-[15px]">₹76,200</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : isAmrita ? (
              /* Custom Program-wise Fees Table for Amrita Online */
              <div className="space-y-6">
                <Card className="overflow-hidden">
                  <CardHeader className="border-b border-gray-100 bg-white">
                    <CardTitle className="text-2xl flex items-center gap-2 text-[#2B5BA6]">
                      <IndianRupee className="h-6 w-6 text-[#FF7B35]" />
                      Program-wise Fee Structure
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                          <tr className="bg-gray-50 text-gray-700 uppercase text-[11px] font-bold tracking-wider border-b border-gray-200">
                            <th className="py-4 px-4 font-bold text-gray-500 whitespace-nowrap">S. No.</th>
                            <th className="py-4 px-4 font-bold text-gray-700 whitespace-nowrap">Course & Specialization</th>
                            <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Semester Fees (INR) - Indian - Excluding Exam Fee</th>
                            <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Total Course Fee (INR) - Indian - Excluding Exam Fee</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm">
                          {[
                            { sn: 1, name: 'BBA General', sem: 23500, total: 141000 },
                            { sn: 2, name: 'BBA Digital Marketing', sem: 27500, total: 165000 },
                            { sn: 3, name: 'BBA ACCA', sem: 41667, total: 250000 },
                            { sn: 4, name: 'BCA General', sem: 23500, total: 141000 },
                            { sn: 5, name: 'BCA Artificial Intelligence & Data Science', sem: 27500, total: 165000 },
                            { sn: 6, name: 'BCOM', sem: 20000, total: 120000 },
                            { sn: 7, name: 'BCOM - INTL', sem: 40500, total: 243000 },
                            { sn: 8, name: 'MBA - Fin, Mktg, HR, FinTech', sem: 55000, total: 220000 },
                            { sn: 9, name: 'MBA - Operations', sem: 56000, total: 224000 },
                            { sn: 10, name: 'MBA - Business Analytics', sem: 56000, total: 224000 },
                            { sn: 11, name: 'MBA - Gen Mgmt', sem: 44000, total: 176000 },
                            { sn: 12, name: 'MBA - INTL', sem: 65000, total: 260000 },
                            { sn: 13, name: 'MBA - AI', sem: 61000, total: 244000 },
                            { sn: 14, name: 'MBA - ESG', sem: 49000, total: 196000 },
                            { sn: 15, name: 'MCA', sem: 35000, total: 140000 },
                            { sn: 16, name: 'MCA - AI - 1st Sem', sem: 45000, total: 195000 },
                            { sn: 17, name: 'MCA - AI - 2,3,4 Sems', sem: 50000, total: 195000 },
                            { sn: 18, name: 'MCA - Cyber - 1st Sem', sem: 45000, total: 195000 },
                            { sn: 19, name: 'MCA - Cyber - 2,3,4 Sems', sem: 50000, total: 195000 },
                            { sn: 20, name: 'MCOM', sem: 22500, total: 90000 },
                            { sn: 21, name: 'MCOM - INTL', sem: 30000, total: 120000 },
                          ].map((row) => (
                            <tr key={row.sn} className="hover:bg-gray-50/50 transition-colors">
                              <td className="py-4 px-4 font-medium text-gray-500">{row.sn}</td>
                              <td className="py-4 px-4 font-bold text-gray-900">{row.name}</td>
                              <td className="py-4 px-4 text-right text-gray-700 font-semibold text-[#2B5BA6]">₹{row.sem.toLocaleString('en-IN')}</td>
                              <td className="py-4 px-4 text-right font-extrabold text-[#FF7B35] text-[15px]">₹{row.total.toLocaleString('en-IN')}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : isDYPatil ? (
              <div className="space-y-6">
                {/* View Mode Selection Toggles */}
                <Card className="overflow-hidden">
                  <CardHeader className="border-b border-gray-100 bg-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6">
                    <div>
                      <CardTitle className="text-2xl flex items-center gap-2 text-[#2B5BA6]">
                        <IndianRupee className="h-6 w-6 text-[#FF7B35]" />
                        DPU Navi Mumbai Online Fees
                      </CardTitle>
                      <p className="text-sm text-gray-500 mt-1">Select fee presentation layout</p>
                    </div>
                    
                    {/* View Mode Toggles */}
                    <div className="flex bg-gray-100 p-1 rounded-xl w-fit border border-gray-200">
                      <button
                        onClick={() => setDpuFeePlan('standard')}
                        className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                          dpuFeePlan === 'standard'
                            ? 'bg-[#2B5BA6] text-white shadow-sm'
                            : 'text-gray-600 hover:text-gray-900'
                        }`}
                      >
                        Standard Fee Table
                      </button>
                      <button
                        onClick={() => setDpuFeePlan('semester')}
                        className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                          dpuFeePlan === 'semester'
                            ? 'bg-[#FF7B35] text-white shadow-sm'
                            : 'text-gray-600 hover:text-gray-900'
                        }`}
                      >
                        Semester-wise Split
                      </button>
                    </div>
                  </CardHeader>
                </Card>

                {dpuFeePlan === 'standard' ? (
                  <Card className="overflow-hidden">
                    <CardHeader className="border-b border-gray-100 bg-white">
                      <CardTitle className="text-xl text-[#2B5BA6] flex items-center gap-2">
                        Standard Fee Structure
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[800px]">
                          <thead>
                            <tr className="bg-gray-50 text-gray-700 uppercase text-[11px] font-bold tracking-wider border-b border-gray-200">
                              <th className="py-4 px-4 font-bold text-gray-500 whitespace-nowrap">S.No</th>
                              <th className="py-4 px-4 font-bold text-gray-700 whitespace-nowrap">Course</th>
                              <th className="py-4 px-4 font-bold text-gray-700 whitespace-nowrap">Specialisation</th>
                              <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Prospectus/Reg Fee</th>
                              <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Exam Fees</th>
                              <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Semester Fee</th>
                              <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Yearly Fee</th>
                              <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">One Time Fee</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100 text-sm">
                            {dpuNaviMumbaiFees.map((row) => (
                              <tr key={row.sn} className="hover:bg-gray-50/50 transition-colors">
                                <td className="py-4 px-4 font-medium text-gray-500">{row.sn}</td>
                                <td className="py-4 px-4 font-bold text-gray-900">{row.course}</td>
                                <td className="py-4 px-4 font-medium text-[#2B5BA6]">{row.specialisation}</td>
                                <td className="py-4 px-4 text-right text-gray-700">₹{row.regFee.toLocaleString('en-IN')}</td>
                                <td className="py-4 px-4 text-right text-gray-700">₹{row.examFee.toLocaleString('en-IN')}</td>
                                <td className="py-4 px-4 text-right text-gray-700 font-semibold">₹{row.semFee.toLocaleString('en-IN')}</td>
                                <td className="py-4 px-4 text-right text-gray-700 font-semibold">₹{row.yearlyFee.toLocaleString('en-IN')}</td>
                                <td className="py-4 px-4 text-right font-extrabold text-[#FF7B35] text-[15px]">₹{row.oneTime.toLocaleString('en-IN')}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <>
                    {/* Custom Category Selection Toggle Card */}
                    <Card className="overflow-hidden">
                      <CardHeader className="border-b border-gray-100 bg-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6">
                        <div>
                          <CardTitle className="text-xl font-bold text-[#2B5BA6]">
                            Semester Payment Details
                          </CardTitle>
                          <p className="text-xs text-gray-500 mt-1">Select residency category to view updated rates</p>
                        </div>
                        
                        {/* Student Category Toggles */}
                        <div className="flex bg-gray-100 p-1 rounded-xl w-fit border border-gray-200">
                          <button
                            onClick={() => setStudentCategory('indian')}
                            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                              studentCategory === 'indian'
                                ? 'bg-[#FF7B35] text-white shadow-sm'
                                : 'text-gray-600 hover:text-gray-900'
                            }`}
                          >
                            Indian Civilian (₹)
                          </button>
                          <button
                            onClick={() => setStudentCategory('international')}
                            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                              studentCategory === 'international'
                                ? 'bg-[#2B5BA6] text-white shadow-sm'
                                : 'text-gray-600 hover:text-gray-900'
                            }`}
                          >
                            International Student ($)
                          </button>
                        </div>
                      </CardHeader>
                    </Card>

                    {/* Programs Fee List */}
                    {dyPatilDetailedFees.map((prog, pIndex) => {
                      const data = studentCategory === 'indian' ? prog.indian : prog.international;
                      const currencySym = studentCategory === 'indian' ? '₹' : '$';
                      
                      return (
                        <Card key={pIndex} className="overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                          <CardHeader className="bg-gradient-to-r from-gray-50 to-white border-b border-gray-150 py-4 px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                            <CardTitle className="text-lg md:text-xl font-bold text-gray-900 flex items-center gap-2">
                              <CheckCircle className="h-5 w-5 text-[#2B5BA6]" />
                              {prog.programName}
                            </CardTitle>
                            <Badge className="bg-[#2B5BA6]/10 text-[#2B5BA6] border border-[#2B5BA6]/20 font-semibold px-3 py-1 rounded-full text-xs self-start sm:self-auto">
                              {prog.duration}
                            </Badge>
                          </CardHeader>
                          <CardContent className="p-0">
                            {data.semesters.length > 0 ? (
                              <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                  <thead>
                                    <tr className="bg-gray-50 border-b border-gray-200 text-xs font-bold text-gray-500 uppercase tracking-wider">
                                      <th className="py-3 px-6">Semester</th>
                                      <th className="py-3 px-6 text-right">Fee Amount</th>
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-gray-100 text-sm">
                                    {data.semesters.map((semVal, semIdx) => {
                                      // Determine semester label
                                      let semLabel = `Semester ${semIdx + 1}`;
                                      if (prog.programName.includes('BBA')) {
                                        if (semIdx === 4) semLabel = 'Semester V';
                                        else if (semIdx === 5) semLabel = 'Semester VI (----)';
                                        else if (semIdx === 6) semLabel = 'Semester VII';
                                        else if (semIdx === 7) semLabel = 'Semester VIII';
                                      }
                                      
                                      const formattedVal = typeof semVal === 'number' 
                                        ? `${currencySym} ${semVal.toLocaleString('en-IN')}`
                                        : semVal;

                                      return (
                                        <tr key={semIdx} className="hover:bg-gray-50/30 transition-colors">
                                          <td className="py-3 px-6 font-medium text-gray-700">{semLabel}</td>
                                          <td className="py-3 px-6 text-right font-bold text-gray-900">{formattedVal}</td>
                                        </tr>
                                      );
                                    })}
                                    
                                    {/* Totals */}
                                    {data.total4Year ? (
                                      <>
                                        <tr className="bg-orange-50/30 font-bold border-t border-orange-100">
                                          <td className="py-3 px-6 text-[#FF7B35]">Total (3 Years Program)</td>
                                          <td className="py-3 px-6 text-right text-[#FF7B35] text-base">
                                            {currencySym} {data.total.toLocaleString('en-IN')}
                                          </td>
                                        </tr>
                                        <tr className="bg-blue-50/20 font-bold">
                                          <td className="py-3 px-6 text-[#2B5BA6]">Total (4 Years Program)</td>
                                          <td className="py-3 px-6 text-right text-[#2B5BA6] text-base">
                                            {currencySym} {data.total4Year?.toLocaleString('en-IN')}
                                          </td>
                                        </tr>
                                      </>
                                    ) : (
                                      <tr className="bg-[#2B5BA6]/5 font-bold border-t border-[#2B5BA6]/10">
                                        <td className="py-4 px-6 text-[#2B5BA6]">Total Program Fee</td>
                                        <td className="py-4 px-6 text-right text-[#2B5BA6] text-lg">
                                          {currencySym} {data.total.toLocaleString('en-IN')}
                                        </td>
                                      </tr>
                                    )}
                                  </tbody>
                                </table>
                              </div>
                            ) : (
                              <div className="p-6 flex items-center justify-between bg-gradient-to-r from-gray-50/50 to-white">
                                <span className="font-semibold text-gray-700">Total Program Fee</span>
                                <span className="font-extrabold text-2xl text-[#2B5BA6]">
                                  {currencySym} {data.total.toLocaleString('en-IN')}
                                </span>
                              </div>
                            )}
                            
                            {prog.scholarship && (
                              <div className="bg-orange-50/60 border-t border-orange-100 px-6 py-3.5 text-xs text-orange-900 flex items-start gap-2.5">
                                <Info className="h-4 w-4 text-[#FF7B35] flex-shrink-0 mt-0.5" />
                                <div>
                                  <strong className="text-orange-950 font-bold">Scholarship Benefit:</strong> {prog.scholarship}
                                </div>
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      );
                    })}
                  </>
                )}
              </div>
            ) : isLPU ? (
              /* Program-wise Fees Table for LPU Online */
              <Card className="overflow-hidden">
                <CardHeader className="border-b border-gray-100 bg-white">
                  <CardTitle className="text-2xl flex items-center gap-2 text-[#2B5BA6]">
                    <IndianRupee className="h-6 w-6 text-[#FF7B35]" />
                    Program-wise Fee Structure (LPU Student Grant Scheme)
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[1000px]">
                      <thead>
                        <tr className="bg-gray-50 text-gray-700 uppercase text-[11px] font-bold tracking-wider border-b border-gray-200">
                          <th className="py-4 px-4 font-bold text-gray-500 whitespace-nowrap">Sn.</th>
                          <th className="py-4 px-4 font-bold text-gray-700 whitespace-nowrap">Program Name</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Actual Sem Fee</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Actual Complete Fee</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Grant Sem Fee</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Grant Lumpsum Fee</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Grant No Cost EMI</th>
                          <th className="py-4 px-4 font-bold text-center text-gray-700 whitespace-nowrap">Duration</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 text-sm">
                        {currentDetailedFees.map((row) => (
                          <tr key={row.sn} className="hover:bg-gray-50/50 transition-colors">
                            <td className="py-4 px-4 font-medium text-gray-500">{row.sn}</td>
                            <td className="py-4 px-4 font-bold text-gray-900">{row.programName}</td>
                            <td className="py-4 px-4 text-right text-gray-700 font-semibold">₹{row.tuitionFeePerYear.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-right text-gray-700 font-semibold">₹{row.totalProgramFee.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-right text-[#2B5BA6] font-semibold">₹{row.registrationFee.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-right text-emerald-600 font-semibold">₹{row.examinationFeePerYear.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-right text-[#FF7B35] font-extrabold text-[15px]">₹{row.alumniFee.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-center">
                              <span className="inline-block px-2.5 py-1 text-xs font-semibold rounded-full bg-blue-50 text-blue-700">
                                {row.duration}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            ) : isChandigarh ? (
              /* Program-wise Fees Table for Chandigarh University Online */
              <Card className="overflow-hidden">
                <CardHeader className="border-b border-gray-100 bg-white">
                  <CardTitle className="text-2xl flex items-center gap-2 text-[#2B5BA6]">
                    <IndianRupee className="h-6 w-6 text-[#FF7B35]" />
                    Program-wise Fee Structure (Jul 2026 Session)
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[950px]">
                      <thead>
                        <tr className="bg-gray-50 text-gray-700 uppercase text-[11px] font-bold tracking-wider border-b border-gray-200">
                          <th className="py-4 px-4 font-bold text-gray-500 whitespace-nowrap">Sn.</th>
                          <th className="py-4 px-4 font-bold text-gray-700 whitespace-nowrap">Program Name</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Prospectus Fee</th>
                          <th className="py-4 px-4 font-bold text-center text-gray-700 whitespace-nowrap">EBD %</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Semester Fee (With EBD)</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Annual Fee (With EBD)</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Lump Sum Fee (With EBD)</th>
                          <th className="py-4 px-4 font-bold text-center text-gray-700 whitespace-nowrap">Duration</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 text-sm">
                        {currentDetailedFees.map((row) => (
                          <tr key={row.sn} className="hover:bg-gray-50/50 transition-colors">
                            <td className="py-4 px-4 font-medium text-gray-500">{row.sn}</td>
                            <td className="py-4 px-4 font-bold text-gray-900">{row.programName}</td>
                            <td className="py-4 px-4 text-right text-gray-700">₹{row.registrationFee.toLocaleString('en-IN')}/-</td>
                            <td className="py-4 px-4 text-center">
                              <span className="inline-block px-2.5 py-0.5 text-xs font-semibold rounded-full bg-emerald-50 text-emerald-700">
                                {row.examinationFeePerYear}%
                              </span>
                            </td>
                            <td className="py-4 px-4 text-right text-gray-700 font-semibold">₹{row.tuitionFeePerYear.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-right text-[#2B5BA6] font-semibold">₹{row.alumniFee.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-right text-[#FF7B35] font-extrabold text-[15px]">₹{row.totalProgramFee.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-center">
                              <span className="inline-block px-2.5 py-1 text-xs font-semibold rounded-full bg-blue-50 text-blue-700">
                                {row.duration}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            ) : isNMIMS ? (
              /* Program-wise Fees Table for NMIMS Online */
              <Card className="overflow-hidden">
                <CardHeader className="border-b border-gray-100 bg-white">
                  <CardTitle className="text-2xl flex items-center gap-2 text-[#2B5BA6]">
                    <IndianRupee className="h-6 w-6 text-[#FF7B35]" />
                    Program-wise Fee Structure (NMIMS Global Access 2026)
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[1200px]">
                      <thead>
                        <tr className="bg-gray-50 text-gray-700 uppercase text-[11px] font-bold tracking-wider border-b border-gray-200">
                          <th className="py-4 px-4 font-bold text-gray-500 whitespace-nowrap">Sn.</th>
                          <th className="py-4 px-4 font-bold text-gray-700 whitespace-nowrap">Program Name</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Registration Fee</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Sem Fee</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Sem Course Fee</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Yearly Fee</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Yearly Course Fee</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Full Lumpsum Fee</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Exam Reattempts</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Project Fee</th>
                          <th className="py-4 px-4 font-bold text-center text-gray-700 whitespace-nowrap">Duration</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 text-sm">
                        {currentDetailedFees.map((row) => {
                          const isMBAWX = row.programName.includes('WX');
                          const isAnalytics = row.programName.includes('Analytics');
                          const years = row.duration.includes('3') ? 3 : 2;
                          const sems = years * 2;
                          
                          // Calculate sem course fee & yearly course fee dynamically if applicable
                          const semCourseFee = row.tuitionFeePerYear > 0 ? (row.tuitionFeePerYear * sems) : 0;
                          const yearlyCourseFee = row.alumniFee > 0 ? (row.alumniFee * years) : 0;

                          // Format cell content helper
                          const formatVal = (val: number, formatAsRupee = true) => {
                            if (val === 0) return '-';
                            return formatAsRupee ? `₹${val.toLocaleString('en-IN')}` : val;
                          };

                          return (
                            <tr key={row.sn} className="hover:bg-gray-50/50 transition-colors">
                              <td className="py-4 px-4 font-medium text-gray-500">{row.sn}</td>
                              <td className="py-4 px-4 font-bold text-gray-900">{row.programName}</td>
                              <td className="py-4 px-4 text-right text-gray-700">{formatVal(row.registrationFee)}</td>
                              <td className="py-4 px-4 text-right text-gray-700 font-semibold">{formatVal(row.tuitionFeePerYear)}</td>
                              <td className="py-4 px-4 text-right text-gray-700">{formatVal(semCourseFee)}</td>
                              <td className="py-4 px-4 text-right text-[#2B5BA6] font-semibold">{formatVal(row.alumniFee)}</td>
                              <td className="py-4 px-4 text-right text-[#2B5BA6]">{formatVal(yearlyCourseFee)}</td>
                              <td className="py-4 px-4 text-right text-[#FF7B35] font-extrabold text-[15px]">₹{row.totalProgramFee.toLocaleString('en-IN')}</td>
                              <td className="py-4 px-4 text-right text-gray-700">{formatVal(row.examinationFeePerYear)}</td>
                              <td className="py-4 px-4 text-right text-gray-700">{isMBAWX ? '-' : '₹1,500'}</td>
                              <td className="py-4 px-4 text-center">
                                <span className="inline-block px-2.5 py-1 text-xs font-semibold rounded-full bg-blue-50 text-blue-700">
                                  {row.duration}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                  <div className="bg-orange-50/60 border-t border-orange-100 p-4 text-xs text-orange-900 flex items-start gap-2.5">
                    <Info className="h-4 w-4 text-[#FF7B35] flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-orange-950 font-bold">Important Notes:</strong>
                      <ul className="list-disc pl-5 mt-1 space-y-1">
                        <li>BBA Business Analytics: First-year fee is identical to BBA. 2nd and 3rd-year fee is ₹30,000 per semester, with total program fee ₹1,45,000.</li>
                        <li>Exam reattempts are charged per subject at ₹800 (₹2,500 for MBA WX).</li>
                        <li>Project fees are ₹1,500 where applicable (except MBA WX).</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : isShoolini ? (
              /* Program-wise Fees Table for Shoolini */
              <Card className="overflow-hidden">
                <CardHeader className="border-b border-gray-100 bg-white">
                  <CardTitle className="text-2xl flex items-center gap-2 text-[#2B5BA6]">
                    <IndianRupee className="h-6 w-6 text-[#FF7B35]" />
                    Program-wise Fee Structure
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[1200px]">
                      <thead>
                        <tr className="bg-gray-50 text-gray-700 uppercase text-[11px] font-bold tracking-wider border-b border-gray-200">
                          <th className="py-4 px-4 font-bold text-gray-500 whitespace-nowrap">Programs</th>
                          <th className="py-4 px-4 font-bold text-gray-700 whitespace-nowrap">Sub-Program</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Application Fees</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Standard/Regular Fee</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Scholarship Applicable</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Fees after Scholarship</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Total Fees</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Annual Fees</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Semester Fees</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 text-sm">
                        {currentDetailedFees.map((row) => {
                          const getMainProgram = (name: string) => {
                            if (name.startsWith('BBA')) return 'BBA';
                            if (name.startsWith('BCA')) return 'BCA';
                            if (name.startsWith('B.Com')) return 'B.Com (Hons)';
                            if (name.startsWith('MBA Premium')) return 'MBA Premium';
                            if (name.startsWith('MBA')) return 'MBA';
                            if (name.startsWith('MCA')) return 'MCA';
                            if (name.startsWith('MSc Data Science')) return 'MSc Data Science';
                            if (name.startsWith('MAJMC')) return 'MAJMC';
                            if (name.startsWith('MA English')) return 'MA English';
                            return name;
                          };
                          const mainProg = getMainProgram(row.programName);
                          return (
                            <tr key={row.sn} className="hover:bg-gray-50/50 transition-colors">
                              <td className="py-4 px-4 font-bold text-gray-900 whitespace-nowrap">{mainProg}</td>
                              <td className="py-4 px-4 font-medium text-gray-700 whitespace-nowrap">{row.programName}</td>
                              <td className="py-4 px-4 text-right text-gray-700">₹{row.registrationFee?.toLocaleString('en-IN') || 0}</td>
                              <td className="py-4 px-4 text-right text-gray-700">₹{row.standardFee?.toLocaleString('en-IN') || 0}</td>
                              <td className="py-4 px-4 text-right text-green-600 font-medium">{row.scholarshipPercentage || '-'}</td>
                              <td className="py-4 px-4 text-right text-gray-700 font-semibold">₹{row.feesAfterScholarship?.toLocaleString('en-IN') || 0}</td>
                              <td className="py-4 px-4 text-right font-extrabold text-[#FF7B35] text-[15px]">₹{row.totalProgramFee.toLocaleString('en-IN')}</td>
                              <td className="py-4 px-4 text-right text-[#2B5BA6] font-semibold">₹{row.tuitionFeePerYear.toLocaleString('en-IN')}</td>
                              <td className="py-4 px-4 text-right text-[#2B5BA6] font-medium">₹{row.semesterFee?.toLocaleString('en-IN') || 0}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
                </Card>
            ) : isJaypee ? (
              /* Program-wise Fees Table for Jaypee */
              <div className="space-y-6">
                <Card className="overflow-hidden">
                  <CardHeader className="border-b border-gray-100 bg-white">
                    <CardTitle className="text-2xl flex items-center gap-2 text-[#2B5BA6]">
                      <IndianRupee className="h-6 w-6 text-[#FF7B35]" />
                      Program-wise Fee Structure
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                          <tr className="bg-gray-50 text-gray-700 uppercase text-[11px] font-bold tracking-wider border-b border-gray-200">
                            <th className="py-4 px-4 font-bold text-gray-500 whitespace-nowrap">Program</th>
                            <th className="py-4 px-4 font-bold text-gray-700 whitespace-nowrap">Total Semesters</th>
                            <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Semester Fee</th>
                            <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Annual Fee</th>
                            <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Full Course Fee</th>
                            <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">One-Time Application Fee</th>
                            <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Exam Fee (Per Sem)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm">
                          {jaypeeFees.map((row) => (
                            <tr key={row.sn} className="hover:bg-gray-50/50 transition-colors">
                              <td className="py-4 px-4 font-bold text-gray-900 whitespace-nowrap">{row.program}</td>
                              <td className="py-4 px-4 font-medium text-gray-700">{row.totalSemesters}</td>
                              <td className="py-4 px-4 text-right text-gray-700 font-semibold">₹{row.semesterFee.toLocaleString('en-IN')}</td>
                              <td className="py-4 px-4 text-right text-gray-700 font-semibold">{typeof row.annualFee === 'number' ? `₹${row.annualFee.toLocaleString('en-IN')}` : row.annualFee}</td>
                              <td className="py-4 px-4 text-right font-extrabold text-[#FF7B35] text-[15px]">₹{row.fullCourseFee.toLocaleString('en-IN')}</td>
                              <td className="py-4 px-4 text-right text-gray-700">₹{row.applicationFee.toLocaleString('en-IN')}</td>
                              <td className="py-4 px-4 text-right text-[#2B5BA6] font-medium">₹{row.examFeePerSem.toLocaleString('en-IN')}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>

                <Card className="overflow-hidden border-t-4 border-[#2B5BA6]">
                  <CardHeader className="border-b border-gray-100 bg-blue-50/50">
                    <CardTitle className="text-xl flex items-center gap-2 text-[#2B5BA6]">
                      <CreditCard className="h-5 w-5 text-[#FF7B35]" />
                      Zero Cost EMI Breakdown (BBA & MBA)
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[600px]">
                        <thead>
                          <tr className="bg-white text-gray-700 uppercase text-[11px] font-bold tracking-wider border-b border-gray-200">
                            <th className="py-4 px-4 font-bold text-gray-500 whitespace-nowrap">Program</th>
                            <th className="py-4 px-4 font-bold text-gray-700 whitespace-nowrap">Payment Plan</th>
                            <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Amount per EMI</th>
                            <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">No. of EMIs</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm">
                          {jaypeeEmi.map((row) => (
                            <tr key={row.sn} className="hover:bg-blue-50/30 transition-colors">
                              <td className="py-4 px-4 font-bold text-gray-900">{row.program}</td>
                              <td className="py-4 px-4 font-medium text-gray-700">{row.paymentPlan}</td>
                              <td className="py-4 px-4 text-right text-[#FF7B35] font-bold text-[15px]">₹{row.amountPerEmi.toLocaleString('en-IN')}</td>
                              <td className="py-4 px-4 text-right text-[#2B5BA6] font-semibold">{row.noOfEmis}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              /* Program-wise Fees Table for Galgotias & others */
              <Card className="overflow-hidden">
                <CardHeader className="border-b border-gray-100 bg-white">
                  <CardTitle className="text-2xl flex items-center gap-2 text-[#2B5BA6]">
                    <IndianRupee className="h-6 w-6 text-[#FF7B35]" />
                    Program-wise Fee Structure
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[750px]">
                      <thead>
                        <tr className="bg-gray-50 text-gray-700 uppercase text-[11px] font-bold tracking-wider border-b border-gray-200">
                          <th className="py-4 px-4 font-bold text-gray-500 whitespace-nowrap">Sn.</th>
                          <th className="py-4 px-4 font-bold text-gray-700 whitespace-nowrap">Program Name</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Registration Fee (One time)</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Tuition Fee Per Year</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Examination Fee Per Year</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Alumni Fee (One Time)</th>
                          <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Total Program Fee</th>
                          <th className="py-4 px-4 font-bold text-center text-gray-700 whitespace-nowrap">Duration</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 text-sm">
                        {currentDetailedFees.map((row) => (
                          <tr key={row.sn} className="hover:bg-gray-50/50 transition-colors">
                            <td className="py-4 px-4 font-medium text-gray-500">{row.sn}</td>
                            <td className="py-4 px-4 font-bold text-gray-900">{row.programName}</td>
                            <td className="py-4 px-4 text-right text-gray-700 font-medium">₹{row.registrationFee.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-right text-gray-700 font-medium">₹{row.tuitionFeePerYear.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-right text-gray-700 font-medium">₹{row.examinationFeePerYear.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-right text-gray-700 font-medium">₹{row.alumniFee.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-right font-extrabold text-[#FF7B35] text-[15px]">₹{row.totalProgramFee.toLocaleString('en-IN')}</td>
                            <td className="py-4 px-4 text-center">
                              <span className="inline-block px-2.5 py-1 text-xs font-semibold rounded-full bg-blue-50 text-blue-700">
                                {row.duration}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            ) }

            {/* Fee Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Fee Breakdown & Components</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-700">Tuition Fee</span>
                    <span className="font-semibold">₹{Math.round(avgFee * 0.7).toLocaleString('en-IN')}</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-700">Examination Fee</span>
                    <span className="font-semibold">₹{Math.round(avgFee * 0.15).toLocaleString('en-IN')}</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-700">Study Material</span>
                    <span className="font-semibold">₹{Math.round(avgFee * 0.1).toLocaleString('en-IN')}</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-700">Other Charges</span>
                    <span className="font-semibold">₹{Math.round(avgFee * 0.05).toLocaleString('en-IN')}</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-[#2B5BA6] text-white rounded-lg font-bold text-lg mt-4">
                    <span>Total Fee (Approx.)</span>
                    <span>₹{avgFee.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Important Information */}
            <Card className="border-2 border-blue-200 bg-blue-50">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <Info className="h-5 w-5 text-[#2B5BA6]" />
                  Important Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-gray-700">
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                  <span>Fees mentioned are approximate and may vary by specialization</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                  <span>One-time registration fee may apply</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                  <span>Fee payment can be done semester-wise or annually</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                  <span>Scholarships available for eligible students</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                  <span>No hidden charges - transparent fee structure</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* EMI Options Card */}
            {university.emiAvailable && (
              <Card className="border-2 border-[#2B5BA6]">
                <CardHeader className="bg-gradient-to-br from-[#2B5BA6] to-[#3A6FB8] text-white">
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    EMI Options Available
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="text-center mb-6">
                    <div className="text-sm text-gray-600 mb-2">Starting from</div>
                    <div className="text-4xl font-bold text-[#2B5BA6] mb-2">
                      ₹{emiPerMonth.toLocaleString('en-IN')}
                    </div>
                    <div className="text-sm text-gray-600">per month</div>
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">12 Months EMI</span>
                      <span className="font-semibold">₹{Math.round(avgFee / 12).toLocaleString('en-IN')}/mo</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">18 Months EMI</span>
                      <span className="font-semibold">₹{Math.round(avgFee / 18).toLocaleString('en-IN')}/mo</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">24 Months EMI</span>
                      <span className="font-semibold">₹{emiPerMonth.toLocaleString('en-IN')}/mo</span>
                    </div>
                  </div>
                  
                  <Button asChild className="w-full bg-[#2B5BA6] hover:bg-[#1E4278]">
                    <Link to="/financing">
                      Learn More About EMI
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Scholarship Card */}
            <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Scholarship Available
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-gray-700">
                  Eligible students can get up to <strong>30% scholarship</strong> on tuition fees.
                </p>
                
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                    <span>Merit-based scholarships</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                    <span>Need-based financial aid</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                    <span>Early bird discounts</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Download Brochure */}
            <Card>
              <CardContent className="pt-6">
                <Button variant="outline" className="w-full border-2 border-[#FF7B35] text-[#FF7B35] hover:bg-[#FF7B35] hover:text-white">
                  <Download className="h-4 w-4 mr-2" />
                  Download Fee Brochure
                </Button>
              </CardContent>
            </Card>

            {/* Contact Card */}
            <Card className="bg-gradient-to-br from-[#FF7B35] to-[#E66520] text-white">
              <CardHeader>
                <CardTitle>Need Assistance?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-orange-100 text-sm">
                  Speak with our counselors to understand fee structure, scholarships, and EMI options.
                </p>
                
                <Button asChild className="w-full bg-white text-[#FF7B35] hover:bg-gray-100">
                  <Link to="/contact">
                    Get Free Counseling
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
