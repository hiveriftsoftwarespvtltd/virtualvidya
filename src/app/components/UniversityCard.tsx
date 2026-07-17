import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Star } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { University } from '../data/universities';

interface UniversityCardProps {
  university: University;
  index?: number;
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

// Generate URL-friendly slug from university name
function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function UniversityCard({ university, index = 0 }: UniversityCardProps) {
  const logoInitials = getLogoInitials(university.name);
  const universitySlug = generateSlug(university.name);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="h-full"
    >
      <Card className="h-full bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group cursor-pointer">
        <CardContent className="p-6 flex flex-col">
          {/* Top Header - Logo */}
          <div className="mb-5 flex justify-center">
            {university.logoUrl ? (
              <div className="w-16 h-16 rounded-lg overflow-hidden shadow-md border-2 border-gray-100">
                <ImageWithFallback
                  src={university.logoUrl}
                  alt={`${university.name} logo`}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-[#2B5BA6] to-[#3A6FB8] flex items-center justify-center shadow-md border-2 border-white">
                <span className="text-white font-bold text-xl tracking-tight">
                  {logoInitials}
                </span>
              </div>
            )}
          </div>

          {/* University Name */}
          <h3 className="text-center text-[17px] font-bold text-[#1E3A8A] leading-snug mb-4 min-h-[3rem] flex items-center justify-center">
            {university.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center justify-center gap-2 mb-5 pb-5 border-b border-gray-100">
            <Star className="h-5 w-5 fill-[#FF7B35] text-[#FF7B35]" />
            <span className="text-base font-bold text-gray-800">
              {university.rating.toFixed(1)}
            </span>
            <span className="text-sm text-gray-500">
              ({university.reviews.toLocaleString('en-IN')} reviews)
            </span>
          </div>

          {/* Key Info Section - Two Column Layout */}
          <div className="mb-5 pb-5 border-b border-gray-100">
            {/* Courses Row */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-[#2B5BA6]">Courses</span>
              <span className="text-base font-bold text-gray-900">{university.courses}</span>
            </div>
            
            {/* Fees Row */}
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#2B5BA6]">Fees</span>
              <span className="text-sm font-bold text-gray-900">
                ₹{university.feesMin.toLocaleString('en-IN')} - ₹{university.feesMax.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          {/* Tag Pill Buttons - Clickable Badges */}
          <div className="flex items-center justify-center gap-2 mb-5">
            {university.ugcApproved && (
              <Link to="/accreditation">
                <Badge className="bg-white border border-[#FF7B35] text-[#FF7B35] hover:bg-[#FF7B35] hover:text-white transition-colors text-xs font-medium px-3 py-1.5 rounded-full cursor-pointer">
                  UGC Approved
                </Badge>
              </Link>
            )}
            {university.emiAvailable && (
              <Link to="/financing">
                <Badge className="bg-white border border-[#2B5BA6] text-[#2B5BA6] hover:bg-[#2B5BA6] hover:text-white transition-colors text-xs font-medium px-3 py-1.5 rounded-full cursor-pointer">
                  EMI Available
                </Badge>
              </Link>
            )}
          </div>

          {/* Action Buttons - Two functional buttons side by side */}
          <div className="space-y-3 mt-auto">
            {/* Apply Now Button - Navigates to contact page */}
            <Button 
              asChild
              className="w-full bg-[#2B5BA6] hover:bg-[#1E4278] text-white font-semibold transition-all duration-300 rounded-lg text-sm h-10"
            >
              <Link to="/contact">
                Apply Now
              </Link>
            </Button>

            {/* View Details and Fee Structure Buttons */}
            <div className="grid grid-cols-2 gap-3">
              {/* View Details Button - Navigates to university detail page */}
              <Button 
                asChild
                className="bg-[#1E3A8A] hover:bg-[#1E40AF] text-white font-semibold transition-all duration-300 rounded-lg text-sm h-10"
              >
                <Link to={`/universities/${universitySlug}/details`}>
                  View Details
                </Link>
              </Button>

              {/* Fee Structure Button - Navigates to fee structure page */}
              <Button 
                asChild
                variant="outline"
                className="bg-white border-2 border-[#1E3A8A] text-[#1E3A8A] hover:bg-[#1E3A8A] hover:text-white font-semibold transition-all duration-300 rounded-lg text-sm h-10"
              >
                <Link to={`/universities/${universitySlug}/fees`}>
                  Fee Structure
                </Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}