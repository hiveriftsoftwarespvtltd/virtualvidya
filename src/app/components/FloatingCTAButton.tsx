import { Link } from 'react-router';
import { Button } from './ui/button';
import { Phone } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function FloatingCTAButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling down 300px
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-20 left-6 z-40 hidden md:block"
        >
          <Button
            asChild
            size="lg"
            className="bg-[#FF7B35] hover:bg-[#E66520] text-white shadow-lg hover:shadow-xl transition-shadow font-semibold"
          >
            <Link to="/contact" className="flex items-center gap-2">
              <Phone className="h-5 w-5" />
              <span>Get Free Counseling</span>
            </Link>
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}