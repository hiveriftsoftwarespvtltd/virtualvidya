import { Link } from 'react-router';
import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';
import logo from "../../assets/image.png";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-white via-gray-50 to-white text-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-4">
              <img src={logo} alt="Virtual Vidya" className="h-10 md:h-24" />
            </Link>
            <p className="text-sm text-gray-600 mb-4 leading-relaxed">
              Your trusted partner in finding the perfect online college and course in India. Compare, choose, and enroll with confidence.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/share/1BhZw1r1kz/?mibextid=wwXlfr"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FF7B35] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/virtualvidya?igsh=aHByemJ6b3pudnN4&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FF7B35] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-base md:text-lg">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm hover:text-[#FF7B35] transition-colors block">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm hover:text-[#FF7B35] transition-colors block">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/colleges" className="text-sm hover:text-[#FF7B35] transition-colors block">
                  All Colleges
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm hover:text-[#FF7B35] transition-colors block">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Courses */}
          <div>
            <h3 className="font-semibold mb-4 text-base md:text-lg">Popular Courses</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/courses/mba" className="text-sm hover:text-[#FF7B35] transition-colors block">
                  Online MBA
                </Link>
              </li>
              <li>
                <Link to="/courses/bba" className="text-sm hover:text-[#FF7B35] transition-colors block">
                  Online BBA
                </Link>
              </li>
              <li>
                <Link to="/courses/bca" className="text-sm hover:text-[#FF7B35] transition-colors block">
                  Online BCA
                </Link>
              </li>
              <li>
                <Link to="/courses/mca" className="text-sm hover:text-[#FF7B35] transition-colors block">
                  Online MCA
                </Link>
              </li>
              <li>
                <Link to="/courses/bcom" className="text-sm hover:text-[#FF7B35] transition-colors block">
                  Online B.Com
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4 text-base md:text-lg">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone className="h-5 w-5 text-[#FF7B35] flex-shrink-0 mt-0.5" />
                <div>
                  <a href="tel:8126535439" className="text-sm hover:text-[#FF7B35] transition-colors">
                    +91 8126535439
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-5 w-5 text-[#FF7B35] flex-shrink-0 mt-0.5" />
                <div>
                  <a href="mailto:virtualvidya4@gmail.com" className="text-sm hover:text-[#FF7B35] transition-colors break-words">
                    virtualvidya4@gmail.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-[#FF7B35] flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  Paltan Bazar, Dehradun, Uttarakhand 248001
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 text-center">
          <p className="text-xs md:text-sm text-gray-500">
            © {currentYear} Virtual Vidya. All rights reserved. | Privacy Policy | Terms & Conditions
          </p>
        </div>
      </div>
    </footer>
  );
}