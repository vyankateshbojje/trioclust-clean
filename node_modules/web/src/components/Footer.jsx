
import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-muted text-muted-foreground border-t">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <img 
              src="https://horizons-cdn.hostinger.com/dbf6248f-60c4-48e8-ab20-c7b9d710f889/694c5335072d7945c31f5841ee387d21.png" 
              alt="TRIOCLUST logo" 
              className="h-10 w-auto"
            />
            <p className="text-sm leading-relaxed">
              Powering businesses and building tech careers through innovative IT solutions, hardware services, and industry-focused training.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider">Quick Links</span>
            <ul className="mt-4 space-y-2">
              <li>
                <Link to="/about" className="text-sm hover:text-primary transition-colors duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-sm hover:text-primary transition-colors duration-200">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/training" className="text-sm hover:text-primary transition-colors duration-200">
                  Training Programs
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-sm hover:text-primary transition-colors duration-200">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/careers" className="text-sm hover:text-primary transition-colors duration-200">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider">Services</span>
            <ul className="mt-4 space-y-2">
              <li>
                <Link to="/services" className="text-sm hover:text-primary transition-colors duration-200">
                  Website Development
                </Link>
              </li>
              <li>
                <Link to="/repair" className="text-sm hover:text-primary transition-colors duration-200">
                  Laptop Repair
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-sm hover:text-primary transition-colors duration-200">
                  UI/UX Design
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-sm hover:text-primary transition-colors duration-200">
                  Network Setup
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider">Contact</span>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                <span className="text-sm">Rajkamal Square, Amravati</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span className="text-sm">+91 XXXXX XXXXX</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span className="text-sm">info@trioclust.com</span>
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex items-center space-x-3 mt-4">
              <a href="#" className="hover:text-primary transition-colors duration-200" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-primary transition-colors duration-200" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-primary transition-colors duration-200" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-primary transition-colors duration-200" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p className="text-sm">
            © 2026 TRIOCLUST®. All rights reserved.
          </p>
          <div className="flex items-center space-x-4">
            <Link to="/privacy" className="text-sm hover:text-primary transition-colors duration-200">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-sm hover:text-primary transition-colors duration-200">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
