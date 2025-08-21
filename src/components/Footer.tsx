import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center">
              <img
                src="/assets/logo.png"
                alt="Faraon Logo"
                className="h-32 w-auto mr-4"
              />
            </div>

            <p className="text-gray-300 leading-relaxed">
              Your trusted insurance partner in South Florida, providing
              comprehensive coverage solutions for businesses since 2016.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center hover:bg-blue-800 transition-colors"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center hover:bg-blue-800 transition-colors"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center hover:bg-blue-800 transition-colors"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xl font-bold mb-6">Navigation</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Homepage
                </Link>
              </li>
              <li>
                <Link
                  to="/quotes"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Quotes
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/insurance"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Insurance
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Insurance Types */}
          <div>
            <h3 className="text-xl font-bold mb-6">Insurance Types</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/trucking-insurance-quote"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Trucking Insurance
                </Link>
              </li>
              <li>
                <Link
                  to="/workers-compensation-quote"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Workers Compensation
                </Link>
              </li>
              <li>
                <Link
                  to="/general-liability-insurance-quote"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  General Liability
                </Link>
              </li>
              <li>
                <Link
                  to="/auto-insurance-quote"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Auto Insurance
                </Link>
              </li>
              <li>
                <Link
                  to="/insurance-bond-quote"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Insurance Bonds
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-primary mr-3" />
                <a
                  href="tel:(850) 518-9363"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  (850) 518-9363
                </a>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-primary mr-3" />
                <a
                  href="mailto:faraoninsurance@gmail.com"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  faraoninsurance@gmail.com
                </a>
              </div>
              <div className="flex items-center">
                <MapPin className="w-5 h-5 text-primary mr-3" />
                <span className="text-gray-300">Miramar, FL 33025</span>
              </div>
            </div>
            <div className="mt-6">
              <p className="text-sm text-gray-400">
                <strong>Hours:</strong> Monday - Friday: 9am - 8pm
              </p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} Faraon Insurance. All rights reserved.
            | Licensed Insurance Agency serving South Florida
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
