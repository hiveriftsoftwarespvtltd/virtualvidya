import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Sparkles, GraduationCap, Users, CheckCircle, Wallet } from 'lucide-react';
import { Link } from 'react-router';

interface Slide {
  id: number;
  heading: string;
  subtext: string;
  ctaPrimary: string;
  ctaPrimaryLink: string;
  ctaSecondary?: string;
  ctaSecondaryLink?: string;
  image: string;
  icon: React.ElementType;
  bgGradient: string;
}

const slides: Slide[] = [
  {
    id: 1,
    heading: 'Empowering Your Dreams',
    subtext: 'Your trusted partner for securing admission in top online universities with expert guidance.',
    ctaPrimary: 'Get Free Consultation',
    ctaPrimaryLink: '/contact',
    ctaSecondary: 'View Universities',
    ctaSecondaryLink: '/colleges',
    image: 'https://images.unsplash.com/photo-1760348082270-3a46a3512850?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGNlbGVicmF0aW5nJTIwZ3JhZHVhdGlvbiUyMHN1Y2Nlc3MlMjBoYXBweXxlbnwxfHx8fDE3NzU0ODAyMzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    icon: Sparkles,
    bgGradient: 'from-[#2B5BA6] via-[#3A6FB8] to-[#5B8FDC]'
  },
  {
    id: 2,
    heading: 'Explore Top Online Universities',
    subtext: '26+ UGC-approved universities with verified reviews and affordable fees.',
    ctaPrimary: 'View Universities',
    ctaPrimaryLink: '/colleges',
    ctaSecondary: 'Contact Expert',
    ctaSecondaryLink: '/contact',
    image: 'https://images.unsplash.com/photo-1758685848208-e108b6af94cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwY2FtcHVzJTIwb25saW5lJTIwbGVhcm5pbmclMjBkaWdpdGFsJTIwZWR1Y2F0aW9ufGVufDF8fHx8MTc3NTQ4MDIzNHww&ixlib=rb-4.1.0&q=80&w=1080',
    icon: GraduationCap,
    bgGradient: 'from-[#1E4278] via-[#2B5BA6] to-[#3A6FB8]'
  },
  {
    id: 3,
    heading: 'Get Expert Career Guidance',
    subtext: 'Personalized counseling based on your goals and academic profile.',
    ctaPrimary: 'Talk to Expert',
    ctaPrimaryLink: '/contact',
    ctaSecondary: 'Explore Courses',
    ctaSecondaryLink: '/colleges',
    image: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW50b3IlMjBzdHVkZW50JTIwY2FyZWVyJTIwZ3VpZGFuY2UlMjBjb3Vuc2VsaW5nfGVufDF8fHx8MTc3NTQ4MDIzNHww&ixlib=rb-4.1.0&q=80&w=1080',
    icon: Users,
    bgGradient: 'from-[#2B5BA6] via-[#5B8FDC] to-[#7BA8E8]'
  },
  {
    id: 4,
    heading: 'Hassle-Free Admission Process',
    subtext: 'From course selection to final admission—we handle everything.',
    ctaPrimary: 'Start Now',
    ctaPrimaryLink: '/colleges',
    ctaSecondary: 'Learn More',
    ctaSecondaryLink: '/about',
    image: 'https://images.unsplash.com/photo-1631540700964-6e292543024c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZG1pc3Npb24lMjBwcm9jZXNzJTIwc3RlcHMlMjBjaGVja2xpc3QlMjBzdWNjZXNzfGVufDF8fHx8MTc3NTQ4MDIzNXww&ixlib=rb-4.1.0&q=80&w=1080',
    icon: CheckCircle,
    bgGradient: 'from-[#3A6FB8] via-[#2B5BA6] to-[#1E4278]'
  },
  {
    id: 5,
    heading: 'Affordable Education with EMI Options',
    subtext: 'Study in top universities without financial stress.',
    ctaPrimary: 'Explore Courses',
    ctaPrimaryLink: '/colleges',
    ctaSecondary: 'Get Free Counseling',
    ctaSecondaryLink: '/contact',
    image: 'https://images.unsplash.com/photo-1671774632523-88c388660952?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZHVjYXRpb24lMjBmaW5hbmNlJTIwbGFwdG9wJTIwYm9va3MlMjBhZmZvcmRhYmxlJTIwbGVhcm5pbmd8ZW58MXx8fHwxNzc1NDgwMjM1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    icon: Wallet,
    bgGradient: 'from-[#5B8FDC] via-[#3A6FB8] to-[#2B5BA6]'
  }
];

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000); // Auto-slide every 5 seconds

    return () => clearInterval(timer);
  }, [currentSlide]);

  const nextSlide = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  return (
    <section className="relative w-full h-[600px] md:h-[700px] lg:h-[750px] overflow-hidden">
      {/* Animated Background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${slides[currentSlide].bgGradient} transition-all duration-1000`}>
        {/* Animated Orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#FF7B35] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#FFB088] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white rounded-full mix-blend-multiply filter blur-3xl opacity-5"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:50px_50px]"></div>

      {/* Content Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="h-full flex items-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentSlide}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.4 }
              }}
              className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center"
            >
              {/* Left Side - Text Content */}
              <div className="text-white z-10 space-y-6">
                {/* Icon Badge */}
                <motion.div 
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30"
                >
                  {(() => {
                    const Icon = slides[currentSlide].icon;
                    return <Icon className="h-5 w-5 text-[#FF7B35]" />;
                  })()}
                  <span className="text-sm font-semibold">Virtual Vidya</span>
                </motion.div>

                {/* Heading */}
                <motion.h1 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
                >
                  {slides[currentSlide].heading}
                </motion.h1>

                {/* Subtext */}
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-lg md:text-xl text-blue-50 leading-relaxed max-w-xl"
                >
                  {slides[currentSlide].subtext}
                </motion.p>

                {/* CTA Buttons */}
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <Button 
                    asChild
                    size="lg"
                    className="bg-gradient-to-r from-[#FF7B35] to-[#E66520] hover:from-[#E66520] hover:to-[#D55310] text-white px-8 py-6 text-base font-bold shadow-2xl shadow-[#FF7B35]/50 hover:shadow-[#FF7B35]/70 hover:scale-105 transition-all duration-300"
                  >
                    <Link to={slides[currentSlide].ctaPrimaryLink}>
                      {slides[currentSlide].ctaPrimary}
                    </Link>
                  </Button>
                  
                  {slides[currentSlide].ctaSecondary && (
                    <Button 
                      asChild
                      size="lg"
                      variant="outline"
                      className="bg-white/10 backdrop-blur-md border-2 border-white/30 text-white hover:bg-white hover:text-[#2B5BA6] px-8 py-6 text-base font-bold hover:scale-105 transition-all duration-300"
                    >
                      <Link to={slides[currentSlide].ctaSecondaryLink || '#'}>
                        {slides[currentSlide].ctaSecondary}
                      </Link>
                    </Button>
                  )}
                </motion.div>
              </div>

              {/* Right Side - Image */}
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3, type: "spring" }}
                className="relative hidden lg:block"
              >
                {/* Glassmorphism Container */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/20 backdrop-blur-sm">
                  {/* Image with Zoom Effect */}
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <ImageWithFallback
                      src={slides[currentSlide].image}
                      alt={slides[currentSlide].heading}
                      className="w-full h-[400px] md:h-[500px] object-cover"
                    />
                  </motion.div>
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2B5BA6]/30 via-transparent to-transparent"></div>
                </div>

                {/* Floating Decorative Elements */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-4 -right-4 w-20 h-20 bg-[#FF7B35] rounded-full opacity-50 blur-xl"
                ></motion.div>
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-4 -left-4 w-24 h-24 bg-white rounded-full opacity-30 blur-xl"
                ></motion.div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 backdrop-blur-md hover:bg-white/30 text-white p-3 rounded-full transition-all hover:scale-110 border border-white/30 shadow-lg"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 backdrop-blur-md hover:bg-white/30 text-white p-3 rounded-full transition-all hover:scale-110 border border-white/30 shadow-lg"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Dots Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide
                ? 'w-12 h-3 bg-[#FF7B35]'
                : 'w-3 h-3 bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Trust Badges - Floating at bottom */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="absolute bottom-24 left-1/2 transform -translate-x-1/2 z-10 hidden md:flex gap-6"
      >
        <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-lg border border-white/30 shadow-lg">
          <CheckCircle className="h-5 w-5 text-[#FF7B35]" />
          <span className="text-white text-sm font-semibold">26+ Universities</span>
        </div>
        <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-lg border border-white/30 shadow-lg">
          <Users className="h-5 w-5 text-[#FF7B35]" />
          <span className="text-white text-sm font-semibold">5000+ Students</span>
        </div>
        <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-lg border border-white/30 shadow-lg">
          <GraduationCap className="h-5 w-5 text-[#FF7B35]" />
          <span className="text-white text-sm font-semibold">100% Success Rate</span>
        </div>
      </motion.div>
    </section>
  );
}
