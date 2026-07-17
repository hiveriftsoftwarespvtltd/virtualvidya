import { useParams, Link } from 'react-router';
import { useState } from 'react';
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
import { universities, universityDetailedFees, FeeDetail, amityDetailedFees, AmityFeeDetail, dyPatilDetailedFees, dpuNaviMumbaiFees } from '../data/universities';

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
  const isLPU = university.id === 'lpu';
  const isChandigarh = university.id === 'chandigarh';
  const isNMIMS = university.id === 'nmims';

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
            {isAmity ? (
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
            ) : isAmrita ? (
              /* Program-wise Fees Table for Amrita Online */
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
