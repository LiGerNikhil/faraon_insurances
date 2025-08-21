import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setActiveDropdown(null);
  };

  const toggleDropdown = (menu: string) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

  return (
    <>
      {/* Logo Banner Section */}
      <div className="bg-primary text-white text-center py-6">
        <img
          src="/assets/logo.png"
          alt="Faraon Insurance Logo"
          className="mx-auto h-20 w-auto object-contain"
        />
        <h1 className="text-2xl font-semibold mt-2 tracking-wide">
          FARAON INSURANCE
        </h1>
        <p className="text-sm uppercase tracking-widest">Commercial Lines</p>
      </div>

      {/* Navigation Bar */}
      <header className="bg-white/50 shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-3">
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-6 mx-auto">
              <Link
                to="/"
                className="px-4 py-2 uppercase font-medium text-gray-700 hover:text-primary hover:bg-blue-50 rounded-md transition-colors"
              >
                Home
              </Link>

              {/* Quotes Dropdown */}
              <div className="relative group">
                <button className="flex items-center px-4 py-2 uppercase font-medium text-gray-700 hover:text-primary hover:bg-blue-50 rounded-md transition-colors">
                  Quotes
                  <ChevronDown size={16} className="ml-1" />
                </button>
                <div className="absolute top-full left-0 bg-white shadow-xl border rounded-lg py-2 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <Link
                    to="/trucking-insurance-quote"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-primary"
                  >
                    Trucking Insurance Quote
                  </Link>
                  <Link
                    to="/workers-compensation-quote"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-primary"
                  >
                    Workers Comp Quote
                  </Link>
                  <Link
                    to="/general-liability-insurance-quote"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-primary"
                  >
                    General Liability Quote
                  </Link>
                  <Link
                    to="/auto-insurance-quote"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-primary"
                  >
                    Auto Insurance Quote
                  </Link>
                  <Link
                    to="/insurance-bond-quote"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-primary"
                  >
                    Insurance Bond Quote
                  </Link>
                </div>
              </div>

              {/* Services Dropdown */}
              <div className="relative group">
                <button className="flex items-center px-4 py-2 uppercase font-medium text-gray-700 hover:text-primary hover:bg-blue-50 rounded-md transition-colors">
                  Services
                  <ChevronDown size={16} className="ml-1" />
                </button>
                <div className="absolute top-full left-0 bg-white shadow-xl border rounded-lg py-2 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <Link
                    to="/make-payment"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-primary"
                  >
                    Make a Payment
                  </Link>
                  <Link
                    to="/proof-of-insurance"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-primary"
                  >
                    Proof of Insurance
                  </Link>
                  <Link
                    to="/free-consultation"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-primary"
                  >
                    Free Consultation
                  </Link>
                </div>
              </div>

              <Link
                to="/insurance"
                className="px-4 py-2 uppercase font-medium text-gray-700 hover:text-primary hover:bg-blue-50 rounded-md transition-colors"
              >
                Insurance
              </Link>

              {/* About Dropdown */}
              <div className="relative group">
                <button className="flex items-center px-4 py-2 uppercase font-medium text-gray-700 hover:text-primary hover:bg-blue-50 rounded-md transition-colors">
                  About
                  <ChevronDown size={16} className="ml-1" />
                </button>
                <div className="absolute top-full left-0 bg-white shadow-xl border rounded-lg py-2 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <Link
                    to="/refer-a-friend"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-primary"
                  >
                    Refer a Friend
                  </Link>
                  <Link
                    to="/insurance-carriers"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-primary"
                  >
                    Insurance Carriers
                  </Link>
                  <Link
                    to="/agency-photo-gallery"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-primary"
                  >
                    Agency Photo Gallery
                  </Link>
                  <Link
                    to="/privacy-policy"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-primary"
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    to="/terms-and-conditions"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-primary"
                  >
                    Terms and Conditions
                  </Link>
                  <Link
                    to="/accessibility-statement"
                    className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-primary"
                  >
                    Accessibility Statement
                  </Link>
                </div>
              </div>

              <Link
                to="/contact"
                className="px-4 py-2 uppercase font-medium text-gray-700 hover:text-primary hover:bg-blue-50 rounded-md transition-colors"
              >
                Contact
              </Link>
            </nav>

            {/* Mobile menu button */}
            <button
              onClick={toggleMenu}
              className="lg:hidden text-gray-700 hover:text-primary"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="lg:hidden border-t bg-white/50">
              <div className="py-4">
                <Link
                  to="/"
                  className="block py-2 text-gray-700 hover:text-primary uppercase font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Home
                </Link>

                {/* Quotes Mobile Dropdown */}
                <div>
                  <button
                    onClick={() => toggleDropdown("quotes")}
                    className="flex items-center justify-between w-full py-2 text-gray-700 hover:text-primary uppercase font-medium"
                  >
                    Quotes
                    <ChevronDown
                      size={16}
                      className={`transition-transform ${
                        activeDropdown === "quotes" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {activeDropdown === "quotes" && (
                    <div className="pl-4 pb-2">
                      <Link
                        to="/trucking-insurance-quote"
                        className="block py-1 text-sm text-gray-600 hover:text-primary"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Trucking Insurance Quote
                      </Link>
                      <Link
                        to="/workers-compensation-quote"
                        className="block py-1 text-sm text-gray-600 hover:text-primary"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Workers Comp Quote
                      </Link>
                      <Link
                        to="/general-liability-insurance-quote"
                        className="block py-1 text-sm text-gray-600 hover:text-primary"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        General Liability Quote
                      </Link>
                      <Link
                        to="/auto-insurance-quote"
                        className="block py-1 text-sm text-gray-600 hover:text-primary"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Auto Insurance Quote
                      </Link>
                      <Link
                        to="/insurance-bond-quote"
                        className="block py-1 text-sm text-gray-600 hover:text-primary"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Insurance Bond Quote
                      </Link>
                    </div>
                  )}
                </div>

                {/* Services Mobile Dropdown */}
                <div>
                  <button
                    onClick={() => toggleDropdown("services")}
                    className="flex items-center justify-between w-full py-2 text-gray-700 hover:text-primary uppercase font-medium"
                  >
                    Services
                    <ChevronDown
                      size={16}
                      className={`transition-transform ${
                        activeDropdown === "services" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {activeDropdown === "services" && (
                    <div className="pl-4 pb-2">
                      <Link
                        to="/make-payment"
                        className="block py-1 text-sm text-gray-600 hover:text-primary"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Make a Payment
                      </Link>
                      <Link
                        to="/proof-of-insurance"
                        className="block py-1 text-sm text-gray-600 hover:text-primary"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Proof of Insurance
                      </Link>
                      <Link
                        to="/free-consultation"
                        className="block py-1 text-sm text-gray-600 hover:text-primary"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Free Consultation
                      </Link>
                    </div>
                  )}
                </div>

                <Link
                  to="/insurance"
                  className="block py-2 text-gray-700 hover:text-primary uppercase font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Insurance
                </Link>

                {/* About Mobile Dropdown */}
                <div>
                  <button
                    onClick={() => toggleDropdown("about")}
                    className="flex items-center justify-between w-full py-2 text-gray-700 hover:text-primary uppercase font-medium"
                  >
                    About
                    <ChevronDown
                      size={16}
                      className={`transition-transform ${
                        activeDropdown === "about" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {activeDropdown === "about" && (
                    <div className="pl-4 pb-2">
                      <Link
                        to="/refer-a-friend"
                        className="block py-1 text-sm text-gray-600 hover:text-primary"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Refer a Friend
                      </Link>
                      <Link
                        to="/insurance-carriers"
                        className="block py-1 text-sm text-gray-600 hover:text-primary"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Insurance Carriers
                      </Link>
                      <Link
                        to="/agency-photo-gallery"
                        className="block py-1 text-sm text-gray-600 hover:text-primary"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Agency Photo Gallery
                      </Link>
                      <Link
                        to="/privacy-policy"
                        className="block py-1 text-sm text-gray-600 hover:text-primary"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Privacy Policy
                      </Link>
                      <Link
                        to="/terms-and-conditions"
                        className="block py-1 text-sm text-gray-600 hover:text-primary"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Terms and Conditions
                      </Link>
                      <Link
                        to="/accessibility-statement"
                        className="block py-1 text-sm text-gray-600 hover:text-primary"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Accessibility Statement
                      </Link>
                    </div>
                  )}
                </div>

                <Link
                  to="/contact"
                  className="block py-2 text-gray-700 hover:text-primary uppercase font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Contact
                </Link>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;
