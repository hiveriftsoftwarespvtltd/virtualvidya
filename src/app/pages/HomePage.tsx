import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router";
import { LeadPopup } from "../components/LeadPopup";
import { Button } from "../components/ui/button";
import carouselImg1 from "../../assets/Caursalimage1.png";
import carouselImg2 from "../../assets/Caursalimage2.png";
import carouselImg3 from "../../assets/Caursalimage3.png";
import carouselImg4 from "../../assets/Caursalimage4.png";
import { Card, CardContent } from "../components/ui/card";
import { TestimonialSection } from "../components/TestimonialSection";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import {
  Search,
  Shield,
  CheckCircle2,
  Award,
  Building2,
  Users,
  BookOpen,
  GraduationCap,
  UserCheck,
  TrendingUp,
  HeadphonesIcon,
  Target,
  Globe,
  Star,
  Clock,
} from "lucide-react";
import { colleges, courses } from "../data/colleges";
import { CollegeCard } from "../components/CollegeCard";
import { testimonials } from "../data/testimonials";
import { universities } from "../data/universities";
import { UniversityCard } from "../components/UniversityCard";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../../styles/carousel.css";
import { motion } from "motion/react";

export function HomePage() {
  const navigate = useNavigate();
  const [openPopup, setOpenPopup] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [collegeList, setCollegeList] = useState<any[]>([]);
  const [courseList, setCourseList] = useState<any[]>([]);
  const [key, setKey] = useState(0);
  useEffect(() => {
  setIsMounted(true);
  setKey(prev => prev + 1);
}, []);
  const [isMounted, setIsMounted] = useState(false);

  const handleSearch = () => {
    if (selectedCourse) {
      navigate(`/colleges?course=${selectedCourse}`);
    } else {
      navigate("/colleges");
    }
  };

  const featuredColleges = colleges.slice(0, 6);

  const stats = [
    { icon: Building2, value: "25+", label: "Partner Universities" },
    { icon: Users, value: "5000+", label: "Students Counseled" },
    { icon: BookOpen, value: "100+", label: "Online Programs" },
    { icon: Award, value: "98%", label: "Success Rate" },
  ];

  const whyChooseUs = [
    {
      icon: Shield,
      title: "UGC Approved Universities",
      description:
        "All our partner universities are UGC-DEB approved, ensuring your degree is recognized and valued.",
    },
    {
      icon: UserCheck,
      title: "Expert Counseling",
      description:
        "Get personalized guidance from experienced education counselors who understand your career goals.",
    },
    {
      icon: TrendingUp,
      title: "Career Growth",
      description:
        "Choose from programs designed to boost your career with industry-relevant skills and knowledge.",
    },
    {
      icon: HeadphonesIcon,
      title: "24/7 Support",
      description:
        "Our support team is always available to help you throughout your educational journey.",
    },
    {
      icon: Target,
      title: "Flexible Learning",
      description:
        "Study at your own pace with online programs designed for working professionals.",
    },
    {
      icon: Globe,
      title: "After Admission Service",
      description:
        "Get continuous support and guidance even after admission to ensure your academic success.",
    },
  ];

  const popularCourses = [
    {
      name: "MBA",
      duration: "2 Years",
      fees: "₹80K - 2.5L",
      students: "3000+",
      rating: "4.7",
    },
    {
      name: "BCA",
      duration: "3 Years",
      fees: "₹50K - 1.8L",
      students: "2500+",
      rating: "4.6",
    },
    {
      name: "MCA",
      duration: "2 Years",
      fees: "₹70K - 2L",
      students: "2000+",
      rating: "4.7",
    },
    {
      name: "B.Com",
      duration: "3 Years",
      fees: "₹50K - 1.5L",
      students: "3500+",
      rating: "4.5",
    },
  ];

  const faqs = [
    {
      question: "Are online degrees valid in India?",
      answer:
        "Yes, online degrees from UGC-DEB approved universities are valid and recognized by employers across India and abroad. Make sure to choose a university that is approved by UGC.",
    },
    {
      question: "How do I choose the right online college?",
      answer:
        "Consider factors like university accreditation, course curriculum, fee structure, faculty expertise, placement support, and alumni reviews. Virtual Vidya helps you compare all these factors easily.",
    },
    {
      question: "What is the admission process for online courses?",
      answer:
        "Most online courses have a simple admission process: fill the application form, submit required documents, pay the admission fee, and start learning. Some universities may require entrance tests for certain programs.",
    },
    {
      question: "Can I work while pursuing an online degree?",
      answer:
        "Absolutely! Online education is designed for working professionals. You can study at your own pace and schedule, making it perfect for those who want to upskill while working.",
    },
    {
      question: "Is Virtual Vidya's service free?",
      answer:
        "Yes, our counseling and comparison services are completely free. We help you find the right college and course without any charges.",
    },
    {
      question: "What documents are required for admission?",
      answer:
        "Generally, you need 10th & 12th mark sheets, graduation degree (for PG courses), ID proof, passport size photos, and caste certificate (if applicable). Specific requirements may vary by university.",
    },
    {
      question: "Do online degrees have the same value as regular degrees?",
      answer:
        "Yes, UGC-approved online degrees have the same value as regular degrees. They are recognized for higher education, government jobs, and private sector employment.",
    },
    {
      question: "What is the duration of online courses?",
      answer:
        "Duration varies by program: Bachelor's degrees typically take 3 years, Master's degrees take 2 years. Most universities offer flexible timelines to complete the course.",
    },
  ];

 const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  arrows: false,
  autoplay: true,
  autoplaySpeed: 3000,
  adaptiveHeight: true,

  // Desktop
  slidesToShow: 1,
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 1024, // tablet
      settings: {
        slidesToShow: 2,
        centerMode: false,
      },
    },
    {
      breakpoint: 768, // mobile
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        centerMode: false,
        centerPadding: "0px",
      },
    },
  ],
};

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        {/* Background Carousel */}
        <div className="absolute inset-0 z-0">
          <Slider
            dots={false}
            infinite={true}
            speed={1000}
            slidesToShow={1}
            slidesToScroll={1}
            autoplay={true}
            autoplaySpeed={4000}
            fade={true}
            arrows={false}
            pauseOnHover={false}
          >
            {[carouselImg1, carouselImg2, carouselImg3, carouselImg4].map(
              (img, index) => (
                <div key={index} className="h-full">
                  <div
                    className="h-screen w-full bg-cover bg-center"
                    style={{
                      backgroundImage: `url(${img})`,
                    }}
                  />
                </div>
              ),
            )}
          </Slider>
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#2B5BA6]/70 via-[#1E3A8A]/65 to-[#FF7B35]/60" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-12">
            <div className="inline-block mb-4">
              <span className="bg-[#FF7B35] text-white px-4 py-2 rounded-full text-sm font-semibold">
                EDUCATION FOR TOMORROW
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Find Your Perfect
              <span className="text-[#FF7B35]"> Online College </span>& Start
              Your Dream Career
            </h1>
            <p className="text-lg md:text-xl text-white/95 mb-8">
              Compare 25+ UGC-approved universities, explore 100+ online
              programs, and get free expert counseling to make the right
              decision for your future.
            </p>
          </div>

          {/* Search Bar */}
          <Card className="max-w-4xl mx-auto shadow-xl border-2 border-[#FF7B35]/20">
            <CardContent className="p-6 md:p-8">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <Select
                    value={selectedCourse}
                    onValueChange={setSelectedCourse}
                  >
                    <SelectTrigger className="w-full h-14 text-base border-2">
                      <SelectValue placeholder="Select a course (MBA, BBA, BCA...)" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Courses</SelectItem>
                      {courses.map((course) => (
                        <SelectItem key={course.id} value={course.id}>
                          {course.name} - {course.fullName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  onClick={handleSearch}
                  className="bg-[#FF7B35] hover:bg-[#E66520] h-14 px-8 text-base font-semibold"
                >
                  <Search className="h-5 w-5 mr-2" />
                  Search Colleges
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-6 mt-10">
            <div className="flex items-center gap-2 bg-white px-6 py-3 rounded-lg shadow-md">
              <Shield className="h-6 w-6 text-[#2B5BA6]" />
              <span className="text-sm font-semibold">UGC Approved</span>
            </div>
            <div className="flex items-center gap-2 bg-white px-6 py-3 rounded-lg shadow-md">
              <CheckCircle2 className="h-6 w-6 text-green-600" />
              <span className="text-sm font-semibold">NAAC Accredited</span>
            </div>
            <div className="flex items-center gap-2 bg-white px-6 py-3 rounded-lg shadow-md">
              <UserCheck className="h-6 w-6 text-[#FF7B35]" />
              <span className="text-sm font-semibold">
                5000+ Students Counseled
              </span>
            </div>
            <div className="flex items-center gap-2 bg-white px-6 py-3 rounded-lg shadow-md">
              <Award className="h-6 w-6 text-purple-600" />
              <span className="text-sm font-semibold">98% Success Rate</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[#2B5BA6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#FF7B35] rounded-full mb-4">
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Online Universities Section */}
      <section className="pt-24 pb-12 bg-gradient-to-br from-gray-50 via-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#1E3A8A] mb-4">
              Top Online Universities
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              UGC-approved universities, verified by us and reviewed by learners
            </p>
          </motion.div>

          {/* University Cards Grid - 4x2 Layout (8 cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {colleges.slice(0, 8).map((college) => (
              <CollegeCard key={college.id} college={college} />
            ))}
          </div>

          {/* View All Button */}
          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-[#2B5BA6] to-[#3A6FB8] hover:from-[#1E4278] hover:to-[#2B5BA6] text-white px-10 py-6 text-base font-bold shadow-xl hover:shadow-2xl transition-all hover:scale-105"
            >
              <Link to="/colleges">Explore All Universities</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#FF7B35] font-semibold text-sm uppercase tracking-wide">
              Simple Process
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Three simple steps to find your perfect online college and start
              your educational journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center border-2 hover:border-[#FF7B35] transition-colors">
              <CardContent className="p-8">
                <div className="bg-gradient-to-br from-[#FF7B35] to-[#E66520] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="h-10 w-10 text-white" />
                </div>
                <div className="text-2xl font-bold text-[#FF7B35] mb-2">
                  Step 1
                </div>
                <h3 className="text-xl font-semibold mb-3">Search & Compare</h3>
                <p className="text-gray-600">
                  Browse through 25+ top universities and compare courses, fees,
                  ratings, and accreditations in one place
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-2 hover:border-[#FF7B35] transition-colors">
              <CardContent className="p-8">
                <div className="bg-gradient-to-br from-[#2B5BA6] to-[#1E4278] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <UserCheck className="h-10 w-10 text-white" />
                </div>
                <div className="text-2xl font-bold text-[#2B5BA6] mb-2">
                  Step 2
                </div>
                <h3 className="text-xl font-semibold mb-3">
                  Get Expert Guidance
                </h3>
                <p className="text-gray-600">
                  Receive free personalized counseling from our education
                  experts to make an informed decision
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-2 hover:border-[#FF7B35] transition-colors">
              <CardContent className="p-8">
                <div className="bg-gradient-to-br from-green-500 to-green-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <GraduationCap className="h-10 w-10 text-white" />
                </div>
                <div className="text-2xl font-bold text-green-600 mb-2">
                  Step 3
                </div>
                <h3 className="text-xl font-semibold mb-3">Apply & Enroll</h3>
                <p className="text-gray-600">
                  Complete your application with our assistance and start your
                  learning journey with confidence
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="py-20 bg-gradient-to-br from-[#E8EEF7] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#FF7B35] font-semibold text-sm uppercase tracking-wide">
              Trending Now
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
              Most Popular Online Courses
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore the most in-demand online programs chosen by thousands of
              students
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularCourses.map((course, index) => (
              <Card
                key={index}
                className="hover:shadow-xl transition-shadow border-2 hover:border-[#FF7B35]"
              >
                <CardContent className="p-6">
                  <div className="bg-[#FF7B35] text-white px-3 py-1 rounded-full text-sm font-semibold inline-block mb-4">
                    {course.name}
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-gray-900">
                    {course.name === "MBA"
                      ? "Master of Business Administration"
                      : course.name === "BCA"
                        ? "Bachelor of Computer Applications"
                        : course.name === "MCA"
                          ? "Master of Computer Applications"
                          : "Bachelor of Commerce"}
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-semibold">{course.duration}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Fee Range:</span>
                      <span className="font-semibold">{course.fees}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Students:</span>
                      <span className="font-semibold">{course.students}</span>
                    </div>
                    {/* <div className="flex items-center justify-between">
                      <span className="text-gray-600">Rating:</span>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">{course.rating}</span>
                      </div>
                    </div> */}
                  </div>
                  <Button
                    asChild
                    className="w-full mt-6 bg-[#2B5BA6] hover:bg-[#1E4278] text-white"
                  >
                    <Link
                      to={`/courses/${course.name.toLowerCase().replace(".", "")}`}
                    >
                      Explore Program
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-2 border-[#FF7B35] text-[#FF7B35] hover:bg-[#FF7B35] hover:text-white"
            >
              <Link to="/colleges">View All Courses</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Colleges */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
            <div>
              <span className="text-[#FF7B35] font-semibold text-sm uppercase tracking-wide">
                Top Universities
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-2">
                Featured Online Colleges
              </h2>
              <p className="text-lg text-gray-600">
                Top-rated universities offering quality online education
              </p>
            </div>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-2 border-[#2B5BA6] text-[#2B5BA6] hover:bg-[#2B5BA6] hover:text-white"
            >
              <Link to="/colleges">View All 25+ Colleges</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredColleges.map((college) => (
              <CollegeCard key={college.id} college={college} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#FF7B35] font-semibold text-sm uppercase tracking-wide">
              Our Advantages
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
              Why Choose Virtual Vidya?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We're committed to helping you make the best decision for your
              educational and career goals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="bg-gradient-to-br from-[#FF7B35] to-[#E66520] w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                    <item.icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-10 sm:mb-14">
            <span className="text-[#FF7B35] font-semibold text-xs sm:text-sm uppercase tracking-wide">
              Success Stories
            </span>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-3">
              What Our Students Say
            </h2>

            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-xl mx-auto">
              Real stories from students who found their perfect college with
              Virtual Vidya
            </p>
          </div>

          {/* Slider */}
          <div className="testimonial-carousel">
            {/* {isMounted && ( */}
            
              <Slider {...settings} key={key}>
                {/* <div className="w-full grid col-span-1"> */}
                {testimonials.map((testimonial, index) => (

                  <div key={index} className="px-2 sm:px-3">
                    <Card className="w-full h-full border hover:shadow-lg transition-all">
                      <CardContent className="p-4 sm:p-6 flex flex-col h-full">
                        {/* User */}
                        <div className="flex items-center gap-3 mb-3">
                          <img
                            src={testimonial.image}
                            alt={testimonial.name}
                            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-[#FF7B35]"
                          />
                          <div>
                            <div className="text-sm sm:text-base font-semibold text-gray-900">
                              {testimonial.name}
                            </div>
                            <div className="text-xs text-gray-500">
                              {testimonial.course}
                            </div>
                          </div>
                        </div>

                        {/* Stars */}
                        <div className="flex gap-1 mb-2">
                          {Array.from({ length: testimonial.rating }).map(
                            (_, i) => (
                              <Star
                                key={i}
                                className="h-3 w-3 sm:h-4 sm:w-4 fill-[#FF7B35] text-[#FF7B35]"
                              />
                            ),
                          )}
                        </div>

                        {/* Text */}
                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed flex-grow">
                          {testimonial.text}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                ))}
                {/* </div> */}
              </Slider>
            {/* )} */}
          </div>
        </div>
      </section>

      {/* CTA Section - Enhanced */}
      <section className="relative py-24 overflow-hidden">
        {/* Animated Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#2B5BA6] via-[#3A6FB8] to-[#2B5BA6]">
          {/* Animated Orange Orbs */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#FF7B35] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-[#FF7B35] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#FF7B35] rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        </div>

        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:50px_50px]"></div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          {/* Icon with Animation */}
          <motion.div
            className="mb-8"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", duration: 0.6 }}
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#FF7B35] shadow-2xl shadow-[#FF7B35]/50 mb-4">
              <Clock className="h-10 w-10 text-white" />
            </div>
          </motion.div>

          {/* Heading with Gradient Text */}
          <motion.h2
            className="text-4xl md:text-6xl font-bold mb-6 text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Ready to Transform Your{" "}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-[#FF7B35] to-[#FFB088] bg-clip-text text-transparent">
                Future?
              </span>
              <span className="absolute bottom-2 left-0 w-full h-3 bg-[#FF7B35] opacity-30 blur-sm"></span>
            </span>
          </motion.h2>

          {/* Description */}
          <motion.p
            className="text-lg md:text-xl mb-10 text-blue-100 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Get personalized guidance from our expert counselors absolutely
            free. Take the first step towards your dream career today!
          </motion.p>

          {/* CTA Buttons with Enhanced Design */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Button
              asChild
              size="lg"
              className="group relative bg-gradient-to-r from-[#FF7B35] to-[#E66520] text-white hover:from-[#E66520] hover:to-[#FF7B35] text-lg px-10 py-7 h-auto font-bold shadow-2xl shadow-[#FF7B35]/50 hover:shadow-[#FF7B35]/70 hover:scale-105 transition-all duration-300"
            >
              <Link to="/contact" className="flex items-center gap-2">
                <span>Get Free Counseling Now</span>
                <Clock className="h-5 w-5 group-hover:rotate-12 transition-transform" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="bg-white/10 backdrop-blur-md border-2 border-white/30 text-white hover:bg-white hover:text-[#2B5BA6] text-lg px-10 py-7 h-auto font-bold hover:scale-105 transition-all duration-300 shadow-xl"
            >
              <Link to="/colleges">Browse All Colleges</Link>
            </Button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            className="mt-12 flex flex-wrap items-center justify-center gap-8 text-white/80"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-[#FF7B35]" />
              <span className="text-sm font-semibold">
                Trusted by 500+ Students
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-[#FF7B35]" />
              <span className="text-sm font-semibold">100% Free Guidance</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-[#FF7B35]" />
              <span className="text-sm font-semibold">Expert Counselors</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#FF7B35] font-semibold text-sm uppercase tracking-wide">
              Have Questions?
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600">
              Find answers to common questions about online education
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white border-2 rounded-lg px-6 hover:border-[#FF7B35] transition-colors"
              >
                <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-[#FF7B35]">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-6">
              Still have questions? Our counselors are here to help!
            </p>
            <Button
              asChild
              size="lg"
              className="bg-[#2B5BA6] hover:bg-[#1E4278] text-white"
            >
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>

      <LeadPopup open={openPopup} onOpenChange={setOpenPopup} />
    </div>
  );
}
