import { useParams, Link, useNavigate } from "react-router";
import { useState } from "react";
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
} from "lucide-react";
import { universityDetailedFees, amityDetailedFees, FeeDetail, AmityFeeDetail, dyPatilDetailedFees, dpuNaviMumbaiFees } from "../data/universities";
import { Input } from "../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import Swal from "sweetalert2";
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
        "https://virtualvidya.in/college-api/api/leads",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            full_name: sidebarName,
            email: "notprovided@virtualvidya.com",
            phone: sidebarPhone,
            course: sidebarCourse,
            college_name: college.name,
            college_id: college.id,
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
                {isAmity ? (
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
                    ) : isAmrita ? (
                      /* Program-wise detailed table for Amrita Online */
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
                                  <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Registration Fee</th>
                                  <th className="py-4 px-4 font-bold text-right text-gray-700 whitespace-nowrap">Exam Fee</th>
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
                                    <td className="py-4 px-4 text-right text-gray-700 font-medium">₹{row.registrationFee.toLocaleString('en-IN')}</td>
                                    <td className="py-4 px-4 text-right text-gray-700 font-medium">₹{row.examinationFeePerYear.toLocaleString('en-IN')}</td>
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
