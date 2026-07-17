import { Link } from 'react-router';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { 
  ArrowLeft, 
  Shield, 
  Award,
  CheckCircle,
  FileCheck,
  Building2,
  Globe
} from 'lucide-react';

export function AccreditationPage() {
  const accreditations = [
    {
      name: 'UGC-DEB Approval',
      icon: Shield,
      description: 'University Grants Commission - Distance Education Bureau approval ensures your online degree is recognized nationwide.',
      benefits: [
        'Valid for government jobs',
        'Accepted for higher education',
        'Recognized by employers',
        'Equivalent to regular degrees'
      ]
    },
    {
      name: 'NAAC Accreditation',
      icon: Award,
      description: 'National Assessment and Accreditation Council certification guarantees quality education standards.',
      benefits: [
        'Quality assurance',
        'International recognition',
        'Better career prospects',
        'Credible certification'
      ]
    },
    {
      name: 'AICTE Approval',
      icon: FileCheck,
      description: 'All India Council for Technical Education approval for technical and management programs.',
      benefits: [
        'Industry-relevant curriculum',
        'Technical program validation',
        'Professional recognition',
        'Enhanced employability'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2B5BA6] to-[#3A6FB8] text-white py-12">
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
            <Shield className="h-16 w-16" />
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">Accreditation & Recognition</h1>
              <p className="text-blue-100 text-lg">Understanding the importance of UGC-approved online education</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Introduction */}
        <Card className="mb-12">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Why Accreditation Matters</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Accreditation is a quality assurance process that ensures educational institutions meet specific standards 
              of excellence. For online education in India, UGC-DEB (University Grants Commission - Distance Education Bureau) 
              approval is crucial as it validates that your degree holds the same value as a traditional on-campus degree.
            </p>
            <p className="text-gray-600 leading-relaxed">
              All universities listed on Virtual Vidya are carefully verified to ensure they hold proper accreditations, 
              giving you confidence that your investment in education will be recognized and valued by employers and 
              institutions nationwide.
            </p>
          </CardContent>
        </Card>

        {/* Accreditation Types */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Types of Accreditations</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {accreditations.map((acc, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-to-br from-[#2B5BA6] to-[#3A6FB8] rounded-lg flex items-center justify-center mb-4">
                    <acc.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl">{acc.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">{acc.description}</p>
                  
                  <div className="space-y-2">
                    <div className="font-semibold text-sm text-gray-900 mb-2">Key Benefits:</div>
                    {acc.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* How to Verify */}
        <Card className="mb-12 border-2 border-[#FF7B35]">
          <CardHeader className="bg-gradient-to-r from-[#FF7B35] to-[#E66520] text-white">
            <CardTitle className="text-2xl">How to Verify University Accreditation</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-[#2B5BA6] text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
                  <div>
                    <h3 className="font-semibold mb-1">Visit Official UGC Website</h3>
                    <p className="text-sm text-gray-600">Check the UGC-DEB approved university list on their official portal</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-[#2B5BA6] text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
                  <div>
                    <h3 className="font-semibold mb-1">Check NAAC Status</h3>
                    <p className="text-sm text-gray-600">Verify the NAAC grade and accreditation status of the university</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-[#2B5BA6] text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
                  <div>
                    <h3 className="font-semibold mb-1">Review University Website</h3>
                    <p className="text-sm text-gray-600">Look for accreditation certificates and recognition details</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-[#2B5BA6] text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">4</div>
                  <div>
                    <h3 className="font-semibold mb-1">Consult with Experts</h3>
                    <p className="text-sm text-gray-600">Get free guidance from Virtual Vidya counselors</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Virtual Vidya Assurance */}
        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200">
          <CardContent className="p-8 text-center">
            <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Virtual Vidya's Verification Promise</h2>
            <p className="text-gray-700 leading-relaxed max-w-3xl mx-auto mb-6">
              Every university listed on our platform undergoes strict verification to ensure they hold valid 
              UGC-DEB approval and proper accreditations. We continuously monitor accreditation status to keep 
              our information up-to-date, so you can make informed decisions with confidence.
            </p>
            
            <Button asChild size="lg" className="bg-[#2B5BA6] hover:bg-[#1E4278]">
              <Link to="/colleges">
                Browse Verified Universities
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
