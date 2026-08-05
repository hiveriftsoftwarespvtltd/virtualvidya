import { useParams, Link, useNavigate } from "react-router";
import React, { useState } from "react";
import { LeadPopup } from "../components/LeadPopup";
import { colleges } from "../data/colleges";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";
import {
  MapPin,
  IndianRupee,
  Award,
  CheckCircle2,
  ArrowLeft,
  Info,
  CreditCard,
} from "lucide-react";
import { universityDetailedFees, amityDetailedFees, FeeDetail, AmityFeeDetail, dyPatilDetailedFees, dpuNaviMumbaiFees, jaypeeFees, jaypeeEmi } from "../data/universities";
import { Input } from "../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import Swal from "sweetalert2";
import { API_ENDPOINTS } from "../config/api";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";

export function CollegeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const college = colleges.find((c) => c.id === id);

  if (!college) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card>
          <CardContent className="p-12 text-center">
            <h2 className="text-2xl font-bold mb-4">College Not Found</h2>
            <p className="text-gray-600 mb-6">
              The college you're looking for doesn't exist.
            </p>
            <Button asChild className="bg-[#FF7B35] hover:bg-[#E66520]">
              <Link to="/colleges">View All Colleges</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const [paymentMode, setPaymentMode] = useState<'direct' | 'loan'>('direct');

  // Fallback generator for other colleges
  const getDetailedFees = (col: typeof college): FeeDetail[] => {
    if (!col) return [];
    let universityId = col.id;
    if (col.id === 'manipal-online') {
      universityId = 'manipal';
    } else if (col.id === 'uttaranchal-online') {
      universityId = 'uttaranchal';
    } else if (col.id === 'lpu-online') {
      universityId = 'lpu';
    } else if (col.id === 'chandigarh-online') {
      universityId = 'chandigarh';
    } else if (col.id === 'nmims-online') {
      universityId = 'nmims';
    }
    if (universityDetailedFees[universityId]) {
      return universityDetailedFees[universityId];
    }
    
    const defaultPrograms = [
      { name: 'MBA (Master of Business Administration)', duration: '2 Years' },
      { name: 'BCA (Bachelor of Computer Applications)', duration: '3 Years' },
      { name: 'MCA (Master of Computer Applications)', duration: '2 Years' }
    ];
    
    return defaultPrograms.map((prog, index) => {
      const isPostGrad = prog.duration === '2 Years';
      const baseFeePerYear = isPostGrad 
        ? Math.round(col.feeRange.max / 2) 
        : Math.round(col.feeRange.min / 3);
      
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

  const isAmity = college.id === 'amity-online';
  const isSMU = college.id === 'sikkim-manipal';
  const isManipal = college.id === 'manipal-online';
  const isSharda = college.id === 'sharda-online';
  const isUU = college.id === 'uttaranchal-online';
  const isAmrita = college.id === 'amrita-online';
  const isDYPatil = college.id === 'dy-patil-online';
  const isLPU = college.id === 'lpu-online';
  const isChandigarh = college.id === 'chandigarh-online';
  const isNMIMS = college.id === 'nmims-online';
  const isVIT = college.id === 'vit-online';
  const isGEU = college.id === 'geu-online';
  const isADTU = college.id === 'adtu-online';
  const isVGU = college.id === 'vgu-online';
  const isDPUPune = college.id === 'dpu-pune-online';
  const isAndhra = college.id === 'andhra-university-online';
  const isParul = college.id === 'parul-university-online';
  const isBennett = college.id === 'bennett-university-online';
  const isAlliance = college.id === 'alliance-university-online';
  const isUpes = college.id === 'upes-online-university';
  const isChrist = college.id === 'christ-university-online';
  const isJaypee = college.id === 'jaypee-online';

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

  const currentDetailedFees = (!isAmity && !isDYPatil) ? getDetailedFees(college) : [];

  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [sidebarName, setSidebarName] = useState("");
  const [sidebarPhone, setSidebarPhone] = useState("");
  const [sidebarCourse, setSidebarCourse] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [studentCategory, setStudentCategory] = useState<'indian' | 'international'>('indian');
  const [dpuFeePlan, setDpuFeePlan] = useState<'standard' | 'semester'>('standard');

  const handleSidebarSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!sidebarName || !sidebarPhone || !sidebarCourse) {
      Swal.fire({
        icon: "error",
        title: "Missing Fields",
        text: "Please fill in all required fields.",
      });
      return;
    }

    if (!/^\d{10}$/.test(sidebarPhone)) {
      setPhoneError("Phone number must be exactly 10 digits");
      return;
    }
    setPhoneError("");

    Swal.fire({
      title: "Submitting...",
      text: "Please wait while we process your request",
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });

    try {
      const response = await fetch(
        API_ENDPOINTS.APPLY_FORM,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            universityName: college.name,
            fullName: sidebarName,
            email: "notprovided@virtualvidya.com",
            phoneNumber: sidebarPhone,
            interestedCourse: sidebarCourse,
          }),
        }
      );

      const contentType = response.headers.get("content-type");
      let data;
      if (contentType && contentType.includes("application/json")) {
        data = await response.json();
      } else {
        throw new Error("Invalid response format");
      }

      if (response.ok) {
        Swal.close();
        Swal.fire({
          icon: "success",
          title: "Request Submitted!",
          text: "Our counselor will contact you shortly.",
          timer: 3000,
          showConfirmButton: false,
        });
        setSidebarName("");
        setSidebarPhone("");
        setSidebarCourse("");
      } else {
        Swal.close();
        Swal.fire({
          icon: "error",
          title: "Submission Failed",
          text: data?.message || "Something went wrong. Please try again.",
        });
      }
    } catch (err) {
      console.error(err);
      Swal.close();
      Swal.fire({
        icon: "error",
        title: "Server Error",
        text: "Could not connect to the server. Please try again later.",
      });
    }
  };

  const handleApplyNow = () => {
    setIsPopupOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2B5BA6] to-[#1E4278] text-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Button
            variant="ghost"
            onClick={() => navigate(-1)}
            className="mb-4 text-white hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>

          <div className="flex flex-col md:flex-row gap-6">
            <img
              src={
                college.logo.startsWith("http")
                  ? college.logo
                  : new URL(
                      `../../assets/ImagesColleges/${college.logo}`,
                      import.meta.url,
                    ).href
              }
              alt={college.name}
              className="w-24 h-24 rounded-lg object-contain bg-white p-2"
            />
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-2">{college.name}</h1>
              <div className="flex flex-wrap items-center gap-4 text-blue-100 mb-3">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  <span>{college.location}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {college.accreditations.map((acc) => (
                  <Badge key={acc} className="bg-[#FF7B35] text-white border-0">
                    <Award className="h-3 w-3 mr-1" />
                    {acc}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <Button
                onClick={handleApplyNow}
                className="bg-[#FF7B35] hover:bg-[#E66520] font-semibold"
              >
                Apply Now
              </Button>
              <Button
                variant="outline"
                asChild
                className="border-2 border-white text-black hover:bg-white hover:text-[#FF7B35]"
              >
                <Link to="/contact">Get Free Counseling</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="overview" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="courses">Courses</TabsTrigger>
                <TabsTrigger value="admission">Admission</TabsTrigger>
                <TabsTrigger value="fees">Fees</TabsTrigger>
              </TabsList>

              <TabsContent value="overview">
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-semibold mb-4">
                      About {college.name}
                    </h2>
                    <p className="text-gray-700 mb-6 leading-relaxed">
                      {college.description}
                    </p>

                    <h3 className="text-xl font-semibold mb-3">
                      Key Highlights
                    </h3>
                    <ul className="space-y-3">
                      {college.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <CheckCircle2 className="h-6 w-6 text-[#FF7B35] flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Accreditations Gallery */}
                    <div className="mt-8 pt-8 border-t border-gray-150">
                      <h3 className="text-xl font-semibold mb-4 text-[#2B5BA6]">
                        Accreditations & Approvals
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex items-start gap-3 p-4 bg-orange-50/40 rounded-xl border border-[#FF7B35]/15">
                          <Award className="h-6 w-6 text-[#FF7B35] mt-1 flex-shrink-0" />
                          <div>
                            <h4 className="font-semibold text-gray-900">UGC-DEB Approved</h4>
                            <p className="text-sm text-gray-600 mt-0.5 leading-relaxed">
                              Degrees are completely valid and equivalent to regular campus degrees.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 p-4 bg-blue-50/40 rounded-xl border border-[#2B5BA6]/15">
                          <CheckCircle2 className="h-6 w-6 text-[#2B5BA6] mt-1 flex-shrink-0" />
                          <div>
                            <h4 className="font-semibold text-gray-900">NAAC Grade Recognition</h4>
                            <p className="text-sm text-gray-600 mt-0.5 leading-relaxed">
                              Recognized by National Assessment and Accreditation Council for quality education.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 p-4 bg-blue-50/40 rounded-xl border border-[#2B5BA6]/15">
                          <MapPin className="h-6 w-6 text-[#2B5BA6] mt-1 flex-shrink-0" />
                          <div>
                            <h4 className="font-semibold text-gray-900">AICTE Approved Programs</h4>
                            <p className="text-sm text-gray-600 mt-0.5 leading-relaxed">
                              Technical and Management courses are recognized by All India Council for Technical Education.
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 p-4 bg-orange-50/40 rounded-xl border border-[#FF7B35]/15">
                          <Award className="h-6 w-6 text-[#FF7B35] mt-1 flex-shrink-0" />
                          <div>
                            <h4 className="font-semibold text-gray-900">Global Equivalence</h4>
                            <p className="text-sm text-gray-600 mt-0.5 leading-relaxed">
                              Evaluated and accepted worldwide for overseas education and employment (WES evaluation).
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Why Choose Online Education here? */}
                    <div className="mt-8 pt-8 border-t border-gray-150">
                      <h3 className="text-xl font-semibold mb-4 text-[#2B5BA6]">
                        Why Choose Online Program?
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="p-4 rounded-xl bg-gray-50 border border-gray-200/60 hover:border-[#FF7B35]/50 transition-colors">
                          <div className="w-10 h-10 bg-[#FF7B35]/10 rounded-lg flex items-center justify-center mb-3">
                            <span className="text-lg">⏰</span>
                          </div>
                          <h4 className="font-semibold text-gray-900 mb-1">Flexibility</h4>
                          <p className="text-xs text-gray-600 leading-relaxed">
                            Learn at your own pace while balancing your job, business, and family commitments.
                          </p>
                        </div>
                        <div className="p-4 rounded-xl bg-gray-50 border border-gray-200/60 hover:border-[#FF7B35]/50 transition-colors">
                          <div className="w-10 h-10 bg-[#2B5BA6]/10 rounded-lg flex items-center justify-center mb-3">
                            <span className="text-lg">💰</span>
                          </div>
                          <h4 className="font-semibold text-gray-900 mb-1">Affordable Fees</h4>
                          <p className="text-xs text-gray-600 leading-relaxed">
                            Save up to 70% of tuition costs compared to on-campus degrees, with easy EMI options.
                          </p>
                        </div>
                        <div className="p-4 rounded-xl bg-gray-50 border border-gray-200/60 hover:border-[#FF7B35]/50 transition-colors">
                          <div className="w-10 h-10 bg-[#FF7B35]/10 rounded-lg flex items-center justify-center mb-3">
                            <span className="text-lg">💻</span>
                          </div>
                          <h4 className="font-semibold text-gray-900 mb-1">Online Exams</h4>
                          <p className="text-xs text-gray-600 leading-relaxed">
                            Take proctored examinations online from anywhere without visiting physical centers.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* FAQs */}
                    <div className="mt-8 pt-8 border-t border-gray-150">
                      <h3 className="text-xl font-semibold mb-4 text-[#2B5BA6]">
                        Frequently Asked Questions
                      </h3>
                      <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="faq-1" className="border-b border-gray-150">
                          <AccordionTrigger className="text-[15px] font-semibold text-gray-900 hover:text-[#FF7B35] transition-colors py-3">
                            Is an online degree valid for Government jobs?
                          </AccordionTrigger>
                          <AccordionContent className="text-sm text-gray-600 leading-relaxed pb-3">
                            Yes. As per UGC regulations, online degrees obtained from recognized and UGC-DEB approved universities are completely valid and equivalent to traditional on-campus degrees for all government exams, higher studies, and corporate recruitments.
                          </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="faq-2" className="border-b border-gray-150">
                          <AccordionTrigger className="text-[15px] font-semibold text-gray-900 hover:text-[#FF7B35] transition-colors py-3">
                            How do online examinations work?
                          </AccordionTrigger>
                          <AccordionContent className="text-sm text-gray-600 leading-relaxed pb-3">
                            Online examinations are conducted through a secure, online-proctored system. You can attempt the exams using your computer or laptop equipped with a working webcam and microphone from the comfort of your home.
                          </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="faq-3" className="border-b border-gray-150">
                          <AccordionTrigger className="text-[15px] font-semibold text-gray-900 hover:text-[#FF7B35] transition-colors py-3">
                            Is fee payment in monthly installments or EMI available?
                          </AccordionTrigger>
                          <AccordionContent className="text-sm text-gray-600 leading-relaxed pb-3">
                            Yes, most online colleges offer flexible installment plans (yearly or semester-wise). Additionally, they partner with financial institutions to offer zero-percent interest EMI schemes for students.
                          </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="faq-4" className="border-b border-gray-150">
                          <AccordionTrigger className="text-[15px] font-semibold text-gray-900 hover:text-[#FF7B35] transition-colors py-3">
                            What kind of support is offered to online students?
                          </AccordionTrigger>
                          <AccordionContent className="text-sm text-gray-600 leading-relaxed pb-3">
                            Students receive comprehensive academic and non-academic support including dedicated student relationship managers, online library access, 24/7 technical helpdesks, and live discussion forums with professors.
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="courses">
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-semibold mb-4">
                      Courses Offered
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {college.courses.map((course) => {
                        const eligibility =
                          college.eligibility[course] || "Contact for details";
                        return (
                          <Card
                            key={course}
                            className="border-2 hover:border-[#FF7B35] transition-colors"
                          >
                            <CardContent className="p-4">
                              <h3 className="font-semibold text-lg mb-2 text-[#2B5BA6]">
                                {course}
                              </h3>
                              <p className="text-sm text-gray-600 mb-3">
                                <strong>Eligibility:</strong> {eligibility}
                              </p>
                              <Button
                                asChild
                                size="sm"
                                variant="outline"
                                className="w-full border-[#FF7B35] text-[#FF7B35] hover:bg-[#FF7B35] hover:text-white"
                              >
                                <Link
                                  to={`/courses/${course.toLowerCase().replace(".", "")}`}
                                >
                                  View Details
                                </Link>
                              </Button>
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="admission">
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-semibold mb-4">
                      Admission Process
                    </h2>
                    <div className="space-y-4">
                      {college.admissionProcess.map((step, index) => (
                        <div key={index} className="flex items-start gap-4">
                          <div className="bg-[#FF7B35] text-white w-10 h-10 rounded-full flex items-center justify-center font-semibold flex-shrink-0 text-lg">
                            {index + 1}
                          </div>
                          <div className="flex-1 pt-2">
                            <p className="text-gray-700 text-lg">{step}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 p-6 bg-gradient-to-br from-[#E8EEF7] to-white rounded-lg border-2 border-[#2B5BA6]/20">
                      <h3 className="font-semibold text-lg mb-2 text-[#2B5BA6]">
                        Need Help with Admission?
                      </h3>
                      <p className="text-gray-700 mb-4">
                        Our counselors can guide you through the entire
                        admission process
                      </p>
                      <Button
                        asChild
                        className="bg-[#FF7B35] hover:bg-[#E66520] font-semibold"
                      >
                        <Link to="/contact">Get Free Counseling</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="fees">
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
                      <CardTitle className="text-2xl font-semibold flex items-center gap-2 text-[#2B5BA6]">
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
                        <CardTitle className="text-2xl font-semibold flex items-center gap-2 text-[#2B5BA6]">
                          <IndianRupee className="h-6 w-6 text-[#FF7B35]" />
                          Fee Structure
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
                        <table className="w-full text-left border-collapse min-w-[700px]">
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
                  /* Other Colleges Detailed Table & Summary */
                  <div className="space-y-6">
                    <Card>
                      <CardContent className="p-6">
                        <h2 className="text-2xl font-semibold mb-4 text-[#2B5BA6] flex items-center gap-2">
                          <IndianRupee className="h-6 w-6 text-[#FF7B35]" />
                          Fee Structure Summary
                        </h2>
                        <div className="bg-gradient-to-br from-[#FFE5D9] to-white p-6 rounded-lg mb-6 border-2 border-[#FF7B35]/20">
                          <div className="flex items-center gap-2 mb-2">
                            <IndianRupee className="h-6 w-6 text-[#FF7B35]" />
                            <span className="text-3xl font-bold text-gray-900">
                              ₹{college.feeRange.min.toLocaleString("en-IN")} - ₹
                              {college.feeRange.max.toLocaleString("en-IN")}
                            </span>
                          </div>
                          <p className="text-gray-600">Total program fee range</p>
                        </div>

                        <div className="space-y-3 text-sm text-gray-600">
                          <p>
                            <strong>Note:</strong> Fee varies based on the course
                            selected. The fee can typically be paid in installments.
                          </p>
                          <p>
                            Some universities offer scholarships and EMI options.
                            Contact us for detailed fee structure and scholarship
                            information.
                          </p>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Program-wise detailed table */}
                    {isSMU ? (
                      <Card className="overflow-hidden">
                        <CardHeader className="border-b border-gray-100 bg-white">
                          <CardTitle className="text-xl font-semibold text-[#2B5BA6]">
                            Program-wise Detailed Fees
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
                      /* Program-wise detailed table for Manipal Jaipur */
                      <Card className="overflow-hidden">
                        <CardHeader className="border-b border-gray-100 bg-white">
                          <CardTitle className="text-xl font-semibold text-[#2B5BA6]">
                            Program-wise Detailed Fees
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
                      /* Program-wise detailed table for Sharda Online */
                      <Card className="overflow-hidden">
                        <CardHeader className="border-b border-gray-100 bg-white">
                          <CardTitle className="text-xl font-semibold text-[#2B5BA6]">
                            Program-wise Detailed Fees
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
                      /* Program-wise detailed table for Uttaranchal Online */
                      <Card className="overflow-hidden">
                        <CardHeader className="border-b border-gray-100 bg-white">
                          <CardTitle className="text-xl font-semibold text-[#2B5BA6]">
                            Program-wise Detailed Fees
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
                      /* Custom Program-wise detailed table for Amrita Online */
                      <div className="space-y-6">
                        <Card className="overflow-hidden">
                          <CardHeader className="border-b border-gray-100 bg-white">
                            <CardTitle className="text-xl font-semibold text-[#2B5BA6]">
                              Program-wise Detailed Fees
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
                              <CardTitle className="text-xl font-semibold text-[#2B5BA6] flex items-center gap-2">
                                <IndianRupee className="h-5 w-5 text-[#FF7B35]" />
                                DPU Navi Mumbai Online Fees
                              </CardTitle>
                              <p className="text-xs text-gray-500 mt-1">Select fee presentation layout</p>
                            </div>
                            
                            {/* View Mode Toggles */}
                            <div className="flex bg-gray-100 p-1 rounded-xl w-fit border border-gray-200">
                              <button
                                onClick={() => setDpuFeePlan('standard')}
                                className={`px-4 py-2 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                                  dpuFeePlan === 'standard'
                                    ? 'bg-[#2B5BA6] text-white shadow-sm'
                                    : 'text-gray-600 hover:text-gray-900'
                                }`}
                              >
                                Standard Fee Table
                              </button>
                              <button
                                onClick={() => setDpuFeePlan('semester')}
                                className={`px-4 py-2 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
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
                              <CardTitle className="text-lg font-semibold text-[#2B5BA6]">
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
                                  <CardTitle className="text-base font-bold text-[#2B5BA6]">
                                    Semester Payment Details
                                  </CardTitle>
                                  <p className="text-xs text-gray-500 mt-1">Select residency category to view updated rates</p>
                                </div>
                                
                                {/* Student Category Toggles */}
                                <div className="flex bg-gray-100 p-1 rounded-xl w-fit border border-gray-200">
                                  <button
                                    onClick={() => setStudentCategory('indian')}
                                    className={`px-4 py-2 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                                      studentCategory === 'indian'
                                        ? 'bg-[#FF7B35] text-white shadow-sm'
                                        : 'text-gray-600 hover:text-gray-900'
                                    }`}
                                  >
                                    Indian Civilian (₹)
                                  </button>
                                  <button
                                    onClick={() => setStudentCategory('international')}
                                    className={`px-4 py-2 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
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
                                  <CardHeader className="bg-gradient-to-r from-gray-50 to-white border-b border-gray-150 py-3 px-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                    <CardTitle className="text-base md:text-lg font-bold text-gray-900 flex items-center gap-2">
                                      <CheckCircle2 className="h-4.5 w-4.5 text-[#2B5BA6]" />
                                      {prog.programName}
                                    </CardTitle>
                                    <Badge className="bg-[#2B5BA6]/10 text-[#2B5BA6] border border-[#2B5BA6]/20 font-semibold px-2.5 py-0.5 rounded-full text-[10px] self-start sm:self-auto">
                                      {prog.duration}
                                    </Badge>
                                  </CardHeader>
                                  <CardContent className="p-0">
                                    {data.semesters.length > 0 ? (
                                      <div className="overflow-x-auto">
                                        <table className="w-full text-left border-collapse">
                                          <thead>
                                            <tr className="bg-gray-50 border-b border-gray-200 text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                                              <th className="py-2.5 px-5">Semester</th>
                                              <th className="py-2.5 px-5 text-right">Fee Amount</th>
                                            </tr>
                                          </thead>
                                          <tbody className="divide-y divide-gray-100 text-xs">
                                            {data.semesters.map((semVal, semIdx) => {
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
                                                  <td className="py-2.5 px-5 font-medium text-gray-700">{semLabel}</td>
                                                  <td className="py-2.5 px-5 text-right font-bold text-gray-900">{formattedVal}</td>
                                                </tr>
                                              );
                                            })}
                                            
                                            {/* Totals */}
                                            {data.total4Year ? (
                                              <>
                                                <tr className="bg-orange-50/30 font-bold border-t border-orange-100">
                                                  <td className="py-2.5 px-5 text-[#FF7B35]">Total (3 Years Program)</td>
                                                  <td className="py-2.5 px-5 text-right text-[#FF7B35] text-sm">
                                                    {currencySym} {data.total.toLocaleString('en-IN')}
                                                  </td>
                                                </tr>
                                                <tr className="bg-blue-50/20 font-bold">
                                                  <td className="py-2.5 px-5 text-[#2B5BA6]">Total (4 Years Program)</td>
                                                  <td className="py-2.5 px-5 text-right text-[#2B5BA6] text-sm">
                                                    {currencySym} {data.total4Year?.toLocaleString('en-IN')}
                                                  </td>
                                                </tr>
                                              </>
                                            ) : (
                                              <tr className="bg-[#2B5BA6]/5 font-bold border-t border-[#2B5BA6]/10">
                                                <td className="py-3 px-5 text-[#2B5BA6]">Total Program Fee</td>
                                                <td className="py-3 px-5 text-right text-[#2B5BA6] text-base">
                                                  {currencySym} {data.total.toLocaleString('en-IN')}
                                                </td>
                                              </tr>
                                            )}
                                          </tbody>
                                        </table>
                                      </div>
                                    ) : (
                                      <div className="p-5 flex items-center justify-between bg-gradient-to-r from-gray-50/50 to-white text-sm">
                                        <span className="font-semibold text-gray-700">Total Program Fee</span>
                                        <span className="font-extrabold text-xl text-[#2B5BA6]">
                                          {currencySym} {data.total.toLocaleString('en-IN')}
                                        </span>
                                      </div>
                                    )}
                                    
                                    {prog.scholarship && (
                                      <div className="bg-orange-50/60 border-t border-orange-100 px-5 py-3 text-[11px] text-orange-950 flex items-start gap-2">
                                        <Info className="h-3.5 w-3.5 text-[#FF7B35] flex-shrink-0 mt-0.5" />
                                        <div>
                                          <strong className="font-bold">Scholarship Benefit:</strong> {prog.scholarship}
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
                      /* Program-wise detailed table for LPU Online */
                      <Card className="overflow-hidden">
                        <CardHeader className="border-b border-gray-100 bg-white">
                          <CardTitle className="text-xl font-semibold text-[#2B5BA6]">
                            Program-wise Detailed Fees (Student Grant Scheme)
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
                      /* Program-wise detailed table for Chandigarh Online */
                      <Card className="overflow-hidden">
                        <CardHeader className="border-b border-gray-100 bg-white">
                          <CardTitle className="text-xl font-semibold text-[#2B5BA6]">
                            Program-wise Detailed Fees (Jul 2026 Session)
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
                      /* Program-wise detailed table for NMIMS Online */
                      <Card className="overflow-hidden">
                        <CardHeader className="border-b border-gray-100 bg-white">
                          <CardTitle className="text-xl font-semibold text-[#2B5BA6]">
                            Program-wise Detailed Fees (NMIMS Global Access 2026)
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
                          <div className="bg-orange-50/60 border-t border-orange-100 p-4 text-xs text-orange-950 flex items-start gap-2">
                            <Info className="h-4 w-4 text-[#FF7B35] flex-shrink-0 mt-0.5" />
                            <div>
                              <strong className="font-bold">Important Notes:</strong>
                              <ul className="list-disc pl-5 mt-1 space-y-1">
                                <li>BBA Business Analytics: First-year fee is identical to BBA. 2nd and 3rd-year fee is ₹30,000 per semester, with total program fee ₹1,45,000.</li>
                                <li>Exam reattempts are charged per subject at ₹800 (₹2,500 for MBA WX).</li>
                                <li>Project fees are ₹1,500 where applicable (except MBA WX).</li>
                              </ul>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ) : (
                      <Card className="overflow-hidden">
                        <CardHeader className="border-b border-gray-100 bg-white">
                          <CardTitle className="text-xl font-semibold text-[#2B5BA6]">
                            Program-wise Detailed Fees
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                          <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse min-w-[700px]">
                              <thead>
                                <tr className="bg-gray-50 text-gray-700 uppercase text-[11px] font-bold tracking-wider border-b border-gray-200">
                                  <th className="py-4 px-4 font-bold text-gray-500 whitespace-nowrap">Sn.</th>
                                  <th className="py-4 px-4 font-bold text-gray-700 whitespace-nowrap">Program Name</th>
                                  <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Registration Fee</th>
                                  <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Tuition Fee Per Year</th>
                                  <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Examination Fee</th>
                                  <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Alumni Fee</th>
                                  <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Total Program Fee</th>
                                  <th className="py-4 px-4 font-bold text-center text-gray-700 whitespace-nowrap">Duration</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-gray-100 text-sm">
                                {currentDetailedFees.map((row) => (
                                  <tr key={row.sn} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="py-4 px-4 font-medium text-gray-500">{row.sn}</td>
                                    <td className="py-4 px-4 font-bold text-gray-900">{row.programName}</td>
                                    <td className="py-4 px-4 text-right text-gray-700">₹{row.registrationFee.toLocaleString('en-IN')}</td>
                                    <td className="py-4 px-4 text-right text-gray-700">₹{row.tuitionFeePerYear.toLocaleString('en-IN')}</td>
                                    <td className="py-4 px-4 text-right text-gray-700">₹{row.examinationFeePerYear.toLocaleString('en-IN')}</td>
                                    <td className="py-4 px-4 text-right text-gray-700">₹{row.alumniFee.toLocaleString('en-IN')}</td>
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
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6 lg:sticky lg:top-36 lg:self-start">
            {/* Quick Info Card */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-4">
                  Quick Information
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-gray-600">Learning Mode:</span>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {college.mode.map((mode) => (
                        <Badge key={mode} variant="secondary">
                          {mode}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-600">Total Courses:</span>
                    <p className="font-semibold">
                      {college.courses.length} Programs
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-600">Accreditations:</span>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {college.accreditations.map((acc) => (
                        <Badge
                          key={acc}
                          className="bg-[#E8EEF7] text-[#2B5BA6] text-xs"
                        >
                          {acc}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* CTA Card (Quick Callback Request Form) */}
            <Card className="bg-gradient-to-br from-[#FF7B35] to-[#E66520] text-white">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-2">Request Call Back</h3>
                <p className="text-orange-100 text-sm mb-4">
                  Fill in your details to get a free consultation for {college.name}
                </p>
                <form onSubmit={handleSidebarSubmit} className="space-y-3 text-left">
                  <div>
                    <label className="block text-xs font-semibold text-orange-100 mb-1 uppercase tracking-wide">
                      Full Name *
                    </label>
                    <Input
                      type="text"
                      required
                      placeholder="Enter your name"
                      value={sidebarName}
                      onChange={(e) => setSidebarName(e.target.value)}
                      className="bg-white text-gray-900 placeholder:text-gray-400 border-0 h-10 text-sm focus-visible:ring-[#FF7B35] focus-visible:ring-offset-0"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-orange-100 mb-1 uppercase tracking-wide">
                      Mobile Number *
                    </label>
                    <Input
                      type="tel"
                      required
                      placeholder="Enter 10-digit number"
                      value={sidebarPhone}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, "");
                        if (val.length <= 10) {
                          setSidebarPhone(val);
                          if (val.length > 0 && val.length !== 10) {
                            setPhoneError("Must be 10 digits");
                          } else {
                            setPhoneError("");
                          }
                        }
                      }}
                      className="bg-white text-gray-900 placeholder:text-gray-400 border-0 h-10 text-sm focus-visible:ring-[#FF7B35] focus-visible:ring-offset-0"
                    />
                    {phoneError && (
                      <span className="text-xs text-yellow-300 font-medium mt-1 block">
                        {phoneError}
                      </span>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-orange-100 mb-1 uppercase tracking-wide">
                      Select Program *
                    </label>
                    <Select
                      required
                      value={sidebarCourse}
                      onValueChange={setSidebarCourse}
                    >
                      <SelectTrigger className="bg-white text-gray-900 border-0 h-10 text-sm focus:ring-[#FF7B35] focus:ring-offset-0 flex justify-between items-center w-full">
                        <SelectValue placeholder="Choose a course" />
                      </SelectTrigger>
                      <SelectContent className="bg-white text-gray-900">
                        {college.courses.map((course) => (
                          <SelectItem key={course} value={course}>
                            {course}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <Button
                    type="submit"
                    className="w-full mt-2 bg-[#2B5BA6] hover:bg-[#1E4278] text-white font-semibold h-10 transition-all shadow-md hover:shadow-lg cursor-pointer"
                  >
                    Request Free Counseling
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Scholarship & EMI Card */}
            <Card className="bg-gradient-to-br from-[#2B5BA6] to-[#1E4278] text-white border-0">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">🎓</span>
                  <h3 className="font-semibold text-base text-white">Scholarships & Financial Aid</h3>
                </div>
                <p className="text-xs text-blue-100 leading-relaxed mb-3">
                  Eligible students can get up to <strong>30% scholarship</strong> on tuition fees. Zero-interest EMI options are also available.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-white/15 text-white hover:bg-white/25 border-0 text-[10px]">
                    Merit Scholarship
                  </Badge>
                  <Badge className="bg-white/15 text-white hover:bg-white/25 border-0 text-[10px]">
                    0% Interest EMI
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Contact Card */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-4">Have Questions?</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Our counselors are here to help you make the right decision
                </p>
                <div className="space-y-2 text-sm">
                  <a
                    href="tel:8126535439"
                    className="flex items-center gap-2 text-[#FF7B35] hover:underline font-medium"
                  >
                    <span>📞</span>
                    <span>8126535439</span>
                  </a>
                  <a
                    href="mailto:virtualvidya4@gmail.com"
                    className="flex items-center gap-2 text-[#FF7B35] hover:underline break-all font-medium"
                  >
                    <span>📧</span>
                    <span>virtualvidya4@gmail.com</span>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <LeadPopup
        open={isPopupOpen}
        onOpenChange={setIsPopupOpen}
        collegeName={college.name}
        collegeId={college.id}
      />
    </div>
  );
}
