import { useParams, Link } from 'react-router';
import { useState } from 'react';
import { LeadPopup } from '../components/LeadPopup';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { 
  ArrowLeft, 
  Star, 
  BookOpen, 
  IndianRupee, 
  Users, 
  Award,
  CheckCircle,
  Clock,
  Globe,
  GraduationCap,
  MapPin,
  Phone,
  Mail
} from 'lucide-react';
import { universities } from '../data/universities';

// Generate URL-friendly slug from university name
function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

// Generate logo initials from university name (fallback)
function getLogoInitials(name: string): string {
  const words = name.split(' ').filter(word => 
    word.length > 2 && !['Online', 'University', 'of', 'the'].includes(word)
  );
  
  if (words.length >= 2) {
    return words[0][0] + words[1][0];
  }
  return words[0]?.slice(0, 2).toUpperCase() || 'UN';
}

export function UniversityDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  
  // Find university by matching slug
  const university = universities.find(
    (uni) => generateSlug(uni.name) === slug
  );

  const [isPopupOpen, setIsPopupOpen] = useState(false);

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

  const features = [
    { icon: BookOpen, label: 'Flexible Learning', value: 'Study at your own pace' },
    { icon: Users, label: 'Expert Faculty', value: 'Learn from industry experts' },
    { icon: Clock, label: 'Duration', value: '1-3 Years (varies by program)' },
    { icon: Globe, label: 'Online Classes', value: '100% Online, Anytime Access' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2B5BA6] to-[#3A6FB8] text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button 
            asChild 
            variant="ghost" 
            className="text-white hover:bg-white/20 mb-4"
          >
            <Link to="/colleges">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Universities
            </Link>
          </Button>
          
          <div className="flex items-start gap-6">
            <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-2xl font-bold text-[#2B5BA6]">
                {getLogoInitials(university.name)}
              </span>
            </div>
            
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-bold mb-3">{university.name}</h1>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 fill-[#FF7B35] text-[#FF7B35]" />
                  <span className="font-bold">{university.rating.toFixed(1)}</span>
                  <span className="text-blue-100">({university.reviews.toLocaleString('en-IN')} reviews)</span>
                </div>
                
                {university.ugcApproved && (
                  <Badge className="bg-white/20 text-white border-white/30">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    UGC Approved
                  </Badge>
                )}
                
                {university.emiAvailable && (
                  <Badge className="bg-white/20 text-white border-white/30">
                    EMI Available
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Overview Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600 leading-relaxed">
                  {university.name} is a UGC-approved institution offering high-quality online education programs 
                  designed for working professionals and students seeking flexible learning options. With a focus 
                  on industry-relevant curriculum and experienced faculty, the university provides excellent 
                  educational opportunities.
                </p>
                
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
                    <BookOpen className="h-8 w-8 text-[#2B5BA6]" />
                    <div>
                      <div className="text-2xl font-bold text-gray-900">{university.courses}</div>
                      <div className="text-sm text-gray-600">Total Courses</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-4 bg-orange-50 rounded-lg">
                    <Users className="h-8 w-8 text-[#FF7B35]" />
                    <div>
                      <div className="text-2xl font-bold text-gray-900">{university.reviews}+</div>
                      <div className="text-sm text-gray-600">Students Enrolled</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Features Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Key Features</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3 p-4 border border-gray-200 rounded-lg hover:border-[#FF7B35] transition-colors">
                      <div className="w-10 h-10 bg-[#2B5BA6]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <feature.icon className="h-5 w-5 text-[#2B5BA6]" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 mb-1">{feature.label}</div>
                        <div className="text-sm text-gray-600">{feature.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Programs Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Available Programs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <GraduationCap className="h-5 w-5 text-[#2B5BA6]" />
                      <span className="font-semibold">MBA - Master of Business Administration</span>
                    </div>
                    <Badge className="bg-green-50 text-green-700">Available</Badge>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <GraduationCap className="h-5 w-5 text-[#2B5BA6]" />
                      <span className="font-semibold">BCA - Bachelor of Computer Applications</span>
                    </div>
                    <Badge className="bg-green-50 text-green-700">Available</Badge>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <GraduationCap className="h-5 w-5 text-[#2B5BA6]" />
                      <span className="font-semibold">MCA - Master of Computer Applications</span>
                    </div>
                    <Badge className="bg-green-50 text-green-700">Available</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6 lg:sticky lg:top-36 lg:self-start">
            {/* Fee Structure Card */}
            <Card className="border-2 border-[#FF7B35]">
              <CardHeader className="bg-gradient-to-br from-[#FF7B35] to-[#E66520] text-white">
                <CardTitle className="flex items-center gap-2">
                  <IndianRupee className="h-5 w-5" />
                  Fee Structure
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-gray-900 mb-2">
                    ₹{university.feesMin.toLocaleString('en-IN')} - ₹{university.feesMax.toLocaleString('en-IN')}
                  </div>
                  <div className="text-sm text-gray-600">Total Program Fee</div>
                </div>
                
                <Button asChild className="w-full bg-[#FF7B35] hover:bg-[#E66520]">
                  <Link to={`/universities/${generateSlug(university.name)}/fees`}>
                    View Detailed Fee Structure
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Accreditation Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-[#2B5BA6]" />
                  Accreditation
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {university.ugcApproved && (
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-gray-700">UGC-DEB Approved</span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-gray-700">NAAC Accredited</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-gray-700">Recognized Degree</span>
                </div>
              </CardContent>
            </Card>

            {/* Contact Card */}
            <Card className="bg-gradient-to-br from-[#2B5BA6] to-[#3A6FB8] text-white">
              <CardHeader>
                <CardTitle>Need Help?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-blue-100 text-sm">
                  Get free counseling and personalized guidance from our experts.
                </p>
                
                <Button 
                  asChild
                  className="w-full bg-white text-[#2B5BA6] hover:bg-gray-100"
                >
                  <Link to="/contact">
                    <Phone className="h-4 w-4 mr-2" />
                    Request Callback
                  </Link>
                </Button>
                
                <div className="pt-4 border-t border-white/20 space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    <span>info@virtualvidya.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    <span>+91 8126535439</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <LeadPopup
        open={isPopupOpen}
        onOpenChange={setIsPopupOpen}
        collegeName={university.name}
        collegeId={university.name} // Using name as ID since university object doesn't seem to have a distinct ID in this context
      />
    </div>
  );
}