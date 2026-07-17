import { Link } from 'react-router';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { 
  ArrowLeft, 
  CreditCard, 
  Wallet,
  CheckCircle,
  IndianRupee,
  TrendingDown,
  Shield,
  Clock
} from 'lucide-react';

export function FinancingPage() {
  const emiPartners = [
    { name: 'Bajaj Finserv', rate: '0% Interest', tenure: 'Up to 24 months' },
    { name: 'HDFC Credila', rate: 'Low Interest', tenure: 'Up to 36 months' },
    { name: 'Auxilo Finserve', rate: '12-15% p.a.', tenure: 'Up to 48 months' },
    { name: 'Avanse Financial', rate: '13-16% p.a.', tenure: 'Up to 60 months' },
  ];

  const benefits = [
    {
      icon: TrendingDown,
      title: 'Flexible Payment Plans',
      description: 'Choose EMI tenures from 6 to 60 months based on your financial comfort'
    },
    {
      icon: Shield,
      title: 'Quick Approval',
      description: 'Get loan approval in 24-48 hours with minimal documentation'
    },
    {
      icon: Wallet,
      title: 'Zero Collateral',
      description: 'No need for collateral or security deposits for education loans'
    },
    {
      icon: Clock,
      title: 'Moratorium Period',
      description: 'Start repayment after course completion with flexible grace periods'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#FF7B35] to-[#E66520] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button 
            asChild 
            variant="ghost" 
            className="text-white hover:bg-white/20 mb-4"
          >
            <Link to="/">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Link>
          </Button>
          
          <div className="flex items-center gap-4">
            <CreditCard className="h-16 w-16" />
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">EMI & Financing Options</h1>
              <p className="text-orange-100 text-lg">Affordable education with flexible payment plans</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Introduction */}
        <Card className="mb-12">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Study Now, Pay Later</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Don't let finances hold you back from pursuing your dream education. Virtual Vidya partners with 
              leading financial institutions to offer flexible EMI and education loan options that make quality 
              online education accessible to everyone.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Whether you're a working professional or a fresh graduate, our financing solutions are designed 
              to fit your budget and help you achieve your career goals without financial stress.
            </p>
          </CardContent>
        </Card>

        {/* EMI Calculator Card */}
        <Card className="mb-12 border-2 border-[#2B5BA6]">
          <CardHeader className="bg-gradient-to-br from-[#2B5BA6] to-[#3A6FB8] text-white">
            <CardTitle className="text-2xl flex items-center gap-2">
              <IndianRupee className="h-6 w-6" />
              Sample EMI Calculation
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="text-center p-6 bg-blue-50 rounded-lg">
                <div className="text-sm text-gray-600 mb-2">Total Fee</div>
                <div className="text-3xl font-bold text-[#2B5BA6]">₹1,00,000</div>
              </div>
              
              <div className="text-center p-6 bg-orange-50 rounded-lg">
                <div className="text-sm text-gray-600 mb-2">EMI Tenure</div>
                <div className="text-3xl font-bold text-[#FF7B35]">24 Months</div>
              </div>
              
              <div className="text-center p-6 bg-green-50 rounded-lg">
                <div className="text-sm text-gray-600 mb-2">Monthly EMI</div>
                <div className="text-3xl font-bold text-green-600">₹4,167</div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-[#FF7B35]/10 to-[#E66520]/10 p-6 rounded-lg border-2 border-[#FF7B35]/20">
              <p className="text-center text-gray-700">
                <strong>Example:</strong> For a course fee of ₹1,00,000, you can pay as low as <strong className="text-[#FF7B35]">₹4,167 per month</strong> 
                with a 24-month EMI plan (interest rates may vary by partner)
              </p>
            </div>
          </CardContent>
        </Card>

        {/* 2026 Session Fee Structure Table */}
        <Card className="mb-12 border-2 border-[#FF7B35]">
          <CardHeader className="bg-gradient-to-br from-[#FF7B35] to-[#E66520] text-white">
            <CardTitle className="text-2xl flex items-center gap-2">
              <IndianRupee className="h-6 w-6" />
              2026 Session Fee Structure & Loan Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0 overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-orange-50 border-b border-orange-100 text-gray-800 font-bold">
                  <th className="p-4 font-semibold text-[#2B5BA6]">Fee Parameter</th>
                  <th className="p-4 font-semibold text-center text-gray-900 bg-orange-100/30">MBA</th>
                  <th className="p-4 font-semibold text-center text-gray-900">MSc</th>
                  <th className="p-4 font-semibold text-center text-gray-900">MCA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-150">
                <tr className="hover:bg-gray-50/50 transition-colors">
                  <td className="p-4 font-medium text-gray-700">Program Fee</td>
                  <td className="p-4 text-center font-semibold text-gray-900 bg-orange-50/10">₹1,80,000</td>
                  <td className="p-4 text-center font-semibold text-gray-900">₹1,70,000</td>
                  <td className="p-4 text-center font-semibold text-gray-900">₹1,60,000</td>
                </tr>
                <tr className="hover:bg-gray-50/50 transition-colors">
                  <td className="p-4 font-medium text-gray-700">Down Payment</td>
                  <td className="p-4 text-center text-gray-600 bg-orange-50/10">₹10,000</td>
                  <td className="p-4 text-center text-gray-600">₹10,000</td>
                  <td className="p-4 text-center text-gray-600">₹10,000</td>
                </tr>
                <tr className="hover:bg-gray-50/50 transition-colors">
                  <td className="p-4 font-medium text-gray-700">Loan Amount</td>
                  <td className="p-4 text-center text-gray-900 font-semibold bg-orange-50/10">₹1,70,000</td>
                  <td className="p-4 text-center text-gray-900 font-semibold">₹1,60,000</td>
                  <td className="p-4 text-center text-gray-900 font-semibold">₹1,50,000</td>
                </tr>
                <tr className="hover:bg-gray-50/50 transition-colors">
                  <td className="p-4 font-medium text-gray-700">Tenure</td>
                  <td className="p-4 text-center text-gray-600 bg-orange-50/10">18 Months</td>
                  <td className="p-4 text-center text-gray-600">18 Months</td>
                  <td className="p-4 text-center text-gray-600">18 Months</td>
                </tr>
                <tr className="hover:bg-gray-50/50 transition-colors">
                  <td className="p-4 font-medium text-gray-700">Amount to be Disbursed</td>
                  <td className="p-4 text-center text-gray-600 bg-orange-50/10">₹1,52,000</td>
                  <td className="p-4 text-center text-gray-600">₹1,43,000</td>
                  <td className="p-4 text-center text-gray-600">₹1,34,000</td>
                </tr>
                <tr className="hover:bg-gray-50/50 transition-colors bg-[#E8EEF7]/10">
                  <td className="p-4 font-semibold text-[#2B5BA6]">Total Fee Collected by VIT</td>
                  <td className="p-4 text-center font-bold text-[#2B5BA6] bg-orange-50/20">₹1,62,000</td>
                  <td className="p-4 text-center font-bold text-[#2B5BA6]">₹1,53,000</td>
                  <td className="p-4 text-center font-bold text-[#2B5BA6]">₹1,44,000</td>
                </tr>
                <tr className="hover:bg-gray-50/50 transition-colors bg-orange-50/10">
                  <td className="p-4 font-semibold text-[#FF7B35]">Monthly EMI</td>
                  <td className="p-4 text-center font-bold text-[#FF7B35] bg-orange-100/10">₹9,444.4</td>
                  <td className="p-4 text-center font-bold text-[#FF7B35]">₹8,888.9</td>
                  <td className="p-4 text-center font-bold text-[#FF7B35]">₹8,333.3</td>
                </tr>
                <tr className="hover:bg-gray-50/50 transition-colors">
                  <td className="p-4 font-medium text-gray-700">Processing Fee</td>
                  <td className="p-4 text-center text-xs text-gray-500 bg-orange-50/10">₹1,999 + GST</td>
                  <td className="p-4 text-center text-xs text-gray-500">₹1,999 + GST</td>
                  <td className="p-4 text-center text-xs text-gray-500">₹1,999 + GST</td>
                </tr>
              </tbody>
            </table>
          </CardContent>
        </Card>

        {/* Benefits */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Why Choose Our Financing Options?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow text-center">
                <CardContent className="pt-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#FF7B35] to-[#E66520] rounded-full flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
                  <p className="text-sm text-gray-600">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* EMI Partners */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-2xl">Our EMI & Loan Partners</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {emiPartners.map((partner, index) => (
                <div key={index} className="p-5 border-2 border-gray-200 rounded-lg hover:border-[#2B5BA6] transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-lg text-gray-900 mb-1">{partner.name}</h3>
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1 text-green-600">
                          <CheckCircle className="h-4 w-4" />
                          <span>{partner.rate}</span>
                        </div>
                        <div className="text-gray-600">
                          {partner.tenure}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Eligibility */}
        <Card className="mb-12 bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200">
          <CardHeader>
            <CardTitle className="text-2xl">Eligibility Criteria</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-4">For Students</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Indian citizen aged 18 years or above</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Admission confirmation from UGC-approved university</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Co-applicant (parent/guardian) may be required</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Valid identity and address proof</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-900 mb-4">Required Documents</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Admission letter from university</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">PAN Card & Aadhaar Card</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Bank statements (last 3-6 months)</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Income proof (salary slips/ITR)</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA */}
        <Card className="bg-gradient-to-br from-[#2B5BA6] to-[#3A6FB8] text-white text-center">
          <CardContent className="p-8">
            <CreditCard className="h-16 w-16 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4">Ready to Start Your Learning Journey?</h2>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Our education counselors will help you understand the best financing options for your chosen program. 
              Get personalized guidance absolutely free!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-[#FF7B35] hover:bg-[#E66520]">
                <Link to="/contact">
                  <CreditCard className="h-5 w-5 mr-2" />
                  Apply for Financing
                </Link>
              </Button>
              
              <Button asChild size="lg" variant="outline" className="bg-white text-[#2B5BA6] hover:bg-gray-100">
                <Link to="/colleges">
                  Browse Universities
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
