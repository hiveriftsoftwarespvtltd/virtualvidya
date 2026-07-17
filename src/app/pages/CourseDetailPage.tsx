import { useParams, Link, useNavigate } from 'react-router';
import { useState } from 'react';
import { LeadPopup } from '../components/LeadPopup';
import { courses, colleges } from '../data/colleges';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { CollegeCard } from '../components/CollegeCard';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { TrendingUp, Clock, IndianRupee, ArrowLeft, Briefcase } from 'lucide-react';

export function CourseDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const course = courses.find((c) => c.id === id);

  const [isPopupOpen, setIsPopupOpen] = useState(false);

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card>
          <CardContent className="p-12 text-center">
            <h2 className="text-2xl font-bold mb-4">Course Not Found</h2>
            <p className="text-gray-600 mb-6">The course you're looking for doesn't exist.</p>
            <Button asChild className="bg-[#FF7B35] hover:bg-[#E66520]">
              <Link to="/">Go to Home</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Find colleges offering this course
  const offeringColleges = colleges.filter((college) =>
    college.courses.includes(course.name)
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#FF7B35] to-[#E66520] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Button 
            variant="ghost" 
            onClick={() => navigate(-1)} 
            className="mb-6 text-white hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>

          <div className="max-w-3xl">
            <Badge className="bg-white/20 text-white mb-4 border-0">Course Details</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {course.fullName} ({course.name})
            </h1>
            <p className="text-lg text-orange-100 mb-6">
              {course.description}
            </p>

            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                <Clock className="h-5 w-5" />
                <span>Duration: {course.duration}</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                <IndianRupee className="h-5 w-5" />
                <span>Avg. Salary: {course.averageSalary}</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                <Briefcase className="h-5 w-5" />
                <span>{offeringColleges.length} Colleges</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Career Opportunities */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="bg-[#FF7B35] p-2 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-semibold">Career Opportunities</h2>
                </div>
                <p className="text-gray-600 mb-4">
                  Graduates with a {course.name} degree can pursue various exciting career paths:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {course.careerOpportunities.map((opportunity, index) => (
                    <div key={index} className="flex items-center gap-3 p-4 bg-[#FFE5D9] rounded-lg border-2 border-[#FF7B35]/20">
                      <Briefcase className="h-5 w-5 text-[#FF7B35] flex-shrink-0" />
                      <span className="font-medium text-gray-900">{opportunity}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-6 bg-gradient-to-br from-green-50 to-white rounded-lg border-2 border-green-200">
                  <h3 className="font-semibold mb-2 text-green-700">Average Salary Range</h3>
                  <div className="flex items-center gap-2">
                    <IndianRupee className="h-6 w-6 text-green-600" />
                    <span className="text-3xl font-bold text-green-700">{course.averageSalary}</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    *Salary varies based on experience, location, and company
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Colleges Offering This Course */}
            <div>
              <h2 className="text-2xl font-semibold mb-6">
                Top Colleges Offering {course.name} ({offeringColleges.length})
              </h2>
              <div className="grid grid-cols-1 gap-6">
                {offeringColleges.map((college) => (
                  <CollegeCard key={college.id} college={college} />
                ))}
              </div>
            </div>

            {/* FAQs */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold mb-6">
                  Frequently Asked Questions
                </h2>
                <Accordion type="single" collapsible className="space-y-2">
                  {course.faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`} className="border-2 rounded-lg px-4 hover:border-[#FF7B35] transition-colors">
                      <AccordionTrigger className="text-left font-semibold hover:text-[#FF7B35]">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-600">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Info */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-4">Course Overview</h3>
                <div className="space-y-4">
                  <div>
                    <span className="text-gray-600 text-sm">Course Name</span>
                    <p className="font-semibold">{course.fullName}</p>
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm">Duration</span>
                    <p className="font-semibold">{course.duration}</p>
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm">Average Salary</span>
                    <p className="font-semibold text-[#FF7B35]">{course.averageSalary}</p>
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm">Colleges Offering</span>
                    <p className="font-semibold">{offeringColleges.length} Universities</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* CTA Card */}
            <Card className="bg-gradient-to-br from-[#2B5BA6] to-[#1E4278] text-white">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-2">
                  Interested in {course.name}?
                </h3>
                <p className="text-blue-100 text-sm mb-4">
                  Get personalized counseling to choose the right college for your {course.name} program
                </p>
                <Button 
                  asChild
                  className="w-full bg-[#FF7B35] hover:bg-[#E66520] text-white font-semibold"
                >
                  <Link to="/contact">Get Free Counseling</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Compare Colleges */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-4">Compare Colleges</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Not sure which college to choose? Compare colleges offering {course.name} to make an informed decision.
                </p>
                <Button asChild variant="outline" className="w-full border-2 border-[#FF7B35] text-[#FF7B35] hover:bg-[#FF7B35] hover:text-white">
                  <Link to={`/colleges?course=${course.id}`}>
                    Compare All Colleges
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Other Popular Courses */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-4">Other Popular Courses</h3>
                <div className="space-y-2">
                  {courses
                    .filter((c) => c.id !== course.id)
                    .slice(0, 5)
                    .map((c) => (
                      <Link
                        key={c.id}
                        to={`/courses/${c.id}`}
                        className="block p-3 rounded-lg hover:bg-[#FFE5D9] transition-colors border-2 border-gray-200 hover:border-[#FF7B35]"
                      >
                        <div className="font-medium text-[#2B5BA6]">{c.name}</div>
                        <div className="text-xs text-gray-500">{c.fullName}</div>
                      </Link>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <LeadPopup
        open={isPopupOpen}
        onOpenChange={setIsPopupOpen}
        collegeName={`Course: ${course.name}`}
        collegeId={course.id}
      />
    </div>
  );
}
