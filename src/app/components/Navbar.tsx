import { Link, useLocation } from 'react-router';
import { Menu, X, Phone, Mail, Facebook, Instagram, Linkedin } from 'lucide-react';
import { Button } from './ui/button';
import { useState } from 'react';
import logo from "../../assets/image.png";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/colleges', label: 'Colleges' },
    { href: '/contact', label: 'Contact' },
  ];

  const isActive = (href: string) => location.pathname === href;

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      {/* Top Bar with Contact Info and Social Icons */}
      <div className="bg-gradient-to-r from-[#2B5BA6] to-[#3A6FB8] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-10 text-sm">
            {/* Contact Info */}
            <div className="hidden md:flex items-center gap-6">
              <a
                href="tel:+919876543210"
                className="flex items-center gap-2 hover:text-[#FF7B35] transition-colors"
              >
                <Phone className="h-3.5 w-3.5" />
                <span className="font-medium">+91 81265 35439</span>
              </a>
              <a
                href="mailto:info@virtualvidya.com"
                className="flex items-center gap-2 hover:text-[#FF7B35] transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                <span className="font-medium">info@virtualvidya.com</span>
              </a>
            </div>

            {/* Social Media Icons */}
            <div className="flex items-center gap-4 ml-auto">
              <span className="text-xs hidden sm:inline opacity-90">Follow Us:</span>
              <a
                href="https://www.facebook.com/share/1BhZw1r1kz/?mibextid=wwXlfr"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FF7B35] transition-all hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/virtualvidya?igsh=aHByemJ6b3pudnN4&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FF7B35] transition-all hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              {/* <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FF7B35] transition-all hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a> */}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center group">
              <img
                src={logo}
                alt="Virtual Vidya"
                className="h-15 md:h-26 transition-transform group-hover:scale-105"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`text-base font-semibold transition-all relative group ${isActive(link.href)
                      ? 'text-[#FF7B35]'
                      : 'text-[#2B5BA6] hover:text-[#FF7B35]'
                    }`}
                >
                  {link.label}
                  {/* Animated underline */}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-[#FF7B35] transition-all duration-300 ${isActive(link.href) ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                  ></span>
                </Link>
              ))}
              <Link
                to="/contact"
                className="inline-flex items-center justify-center bg-gradient-to-r from-[#FF7B35] to-[#E66520] hover:from-[#E66520] hover:to-[#FF7B35] text-white font-semibold px-6 py-2.5 rounded-md shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                Book Your Counseling
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6 text-[#2B5BA6]" />
              ) : (
                <Menu className="h-6 w-6 text-[#2B5BA6]" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200 animate-in slide-in-from-top-5 duration-300">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`block py-3 px-4 text-base font-semibold rounded-lg transition-colors ${isActive(link.href)
                      ? 'text-[#FF7B35] bg-orange-50'
                      : 'text-[#2B5BA6] hover:bg-blue-50'
                    }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}

              {/* Mobile Contact Info */}
              <div className="mt-4 pt-4 border-t border-gray-200 space-y-2">
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#2B5BA6] px-4 py-2"
                >
                  <Phone className="h-4 w-4" />
                  <span>+91  81265 35439</span>
                </a>
                <a
                  href="mailto:info@virtualvidya.com"
                  className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#2B5BA6] px-4 py-2"
                >
                  <Mail className="h-4 w-4" />
                  <span>info@virtualvidya.com</span>
                </a>
              </div>

              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full mt-4 text-center bg-gradient-to-r from-[#FF7B35] to-[#E66520] hover:from-[#E66520] hover:to-[#FF7B35] text-white font-semibold shadow-lg px-6 py-2.5 rounded-md"
              >
                Get Free Counseling
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}