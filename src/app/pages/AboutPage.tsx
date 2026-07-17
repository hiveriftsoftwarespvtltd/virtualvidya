import { motion } from 'motion/react';
import aboutImg1 from "../../assets/aboutusimage1.png";
import aboutImg2 from "../../assets/aboutusimage2.png";
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { 
  Target, 
  Eye, 
  UserCheck, 
  Award, 
  Shield, 
  CheckCircle2, 
  Users, 
  BookOpen, 
  TrendingUp, 
  HeadphonesIcon, 
  Sparkles,
  GraduationCap,
  Heart,
  Zap
} from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Link } from 'react-router';

export function AboutPage() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const whyChooseUs = [
    {
      icon: <UserCheck className="h-8 w-8" />,
      title: 'Personalized Counseling',
      description: 'One-on-one guidance tailored to your goals and aspirations'
    },
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: 'Expert Knowledge',
      description: 'Deep insights into top colleges and admission processes'
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'Transparent Process',
      description: 'Clear, honest communication at every step of your journey'
    },
    {
      icon: <HeadphonesIcon className="h-8 w-8" />,
      title: 'End-to-End Support',
      description: 'Complete assistance from selection to final admission'
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'Hassle-Free Process',
      description: 'Simplified procedures that save time and reduce stress'
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: 'Student-Centric',
      description: 'Your success and satisfaction are our top priorities'
    }
  ];

  const missionPoints = [
    'Simplify the admission process',
    'Provide transparent guidance',
    'Help in career decision-making',
    'Connect students with top colleges'
  ];

  const visionPoints = [
    'Make quality education accessible',
    'Build trust through transparency',
    'Guide students toward successful careers'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#2B5BA6] via-[#3A6FB8] to-[#2B5BA6] text-white py-20 md:py-32 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#FF7B35] rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6"
              >
                <Sparkles className="h-4 w-4 text-[#FF7B35]" />
                <span className="text-sm font-medium">Education Excellence Since 2020</span>
              </motion.div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Empowering Your Dreams
              </h1>
              
              <p className="text-lg md:text-xl text-blue-100 mb-8 leading-relaxed">
                Your trusted partner in securing admission to the top 20 colleges with expert guidance and complete transparency.
              </p>
              
              <Link to="/contact">
                <Button 
                  size="lg" 
                  className="bg-[#FF7B35] hover:bg-[#E66520] text-white px-8 py-6 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all hover:scale-105"
                >
                  Get Free Consultation
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
             <ImageWithFallback
  src={aboutImg1}
  alt="Students studying"
  className="w-full h-auto"
/>
                {/* Decorative Elements */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#FF7B35] rounded-full opacity-20 blur-2xl"></div>
                <div className="absolute -top-4 -left-4 w-32 h-32 bg-white rounded-full opacity-20 blur-2xl"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
             <ImageWithFallback
  src={aboutImg2}
  alt="Modern education"
  className="w-full h-auto"
/>
                <div className="absolute inset-0 bg-gradient-to-t from-[#2B5BA6]/20 to-transparent"></div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-[#FF7B35] font-semibold text-sm uppercase tracking-wide">About Us</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-6">
                About Virtual Vidya
              </h2>
              
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  At <span className="font-semibold text-[#2B5BA6]">Virtual Vidya</span>, we believe every student deserves the right guidance to build a successful future.
                </p>
                
                <p>
                  Navigating college admissions—especially for top institutions—can be confusing. We offer expert guidance and complete support from course selection to final admission.
                </p>
                
                <p>
                  Our approach is <span className="font-semibold text-[#2B5BA6]">personalized and student-focused</span>, providing tailored solutions to help you make confident and informed decisions.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#FF7B35]">500+</div>
                  <div className="text-sm text-gray-600 mt-1">Students Placed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#2B5BA6]">20+</div>
                  <div className="text-sm text-gray-600 mt-1">Partner Colleges</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Highlight Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Building Successful Futures
            </h2>
            <p className="text-lg text-gray-600">Virtual Vidya Campus</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <TrendingUp className="h-12 w-12" />, title: 'Growth', color: 'from-blue-500 to-blue-600' },
              { icon: <GraduationCap className="h-12 w-12" />, title: 'Education', color: 'from-orange-500 to-orange-600' },
              { icon: <Award className="h-12 w-12" />, title: 'Success', color: 'from-blue-500 to-blue-600' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="border-0 shadow-lg hover:shadow-2xl transition-all">
                  <CardContent className="p-8 text-center">
                    <div className={`w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-lg`}>
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Mission Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="h-full border-2 border-blue-100 hover:border-[#2B5BA6] transition-all hover:shadow-xl">
                <CardContent className="p-8">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#2B5BA6] to-[#3A6FB8] flex items-center justify-center mb-6 shadow-lg">
                    <Target className="h-8 w-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Empowering students with the right knowledge and guidance to achieve their educational goals.
                  </p>
                  
                  <ul className="space-y-3">
                    {missionPoints.map((point, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle2 className="h-5 w-5 text-[#2B5BA6] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{point}</span>
                      </motion.li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            {/* Vision Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="h-full border-2 border-orange-100 hover:border-[#FF7B35] transition-all hover:shadow-xl">
                <CardContent className="p-8">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FF7B35] to-[#E66520] flex items-center justify-center mb-6 shadow-lg">
                    <Eye className="h-8 w-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    To become a trusted leader in education consultancy through transparency and excellence.
                  </p>
                  
                  <ul className="space-y-3">
                    {visionPoints.map((point, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle2 className="h-5 w-5 text-[#FF7B35] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{point}</span>
                      </motion.li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#FF7B35] font-semibold text-sm uppercase tracking-wide">Our Advantages</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
              Why Choose Us?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover what makes Virtual Vidya the preferred choice for thousands of students
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all bg-white">
                  <CardContent className="p-6">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#2B5BA6] to-[#3A6FB8] flex items-center justify-center mb-4 text-white shadow-md">
                      {item.icon}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#2B5BA6] via-[#3A6FB8] to-[#FF7B35] text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#FF7B35] rounded-full blur-3xl"></div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Ready to Secure Your Future?
            </h2>
            
            <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed">
              Stop stressing over admissions. Get expert help and join your dream college this year.
            </p>
            
            <Link to="/contact">
              <Button 
                size="lg" 
                className="bg-white text-[#2B5BA6] hover:bg-gray-100 px-8 py-6 text-lg font-semibold shadow-2xl hover:shadow-3xl transition-all hover:scale-105"
              >
                Get Free Consultation
              </Button>
            </Link>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
              {[
                { value: '500+', label: 'Students Guided' },
                { value: '20+', label: 'Top Colleges' },
                { value: '98%', label: 'Success Rate' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</div>
                  <div className="text-sm md:text-base text-blue-100">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}