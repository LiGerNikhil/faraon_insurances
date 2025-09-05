import React, { useState } from "react";
import { Link } from "react-router-dom";
import emailjs from "emailjs-com";

const Hero = () => {
  const [formData, setFormData] = useState({
    businessName: "",
    email: "",
    phone: "",
    industry: "",
    termsAccepted: false,
  });

  const [loading, setLoading] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, type, value, checked } = e.target as HTMLInputElement;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        "service_0mf7g1f", // 🔹 Replace with EmailJS Service ID
        "template_6bz851c", // 🔹 Replace with EmailJS Template ID
        {
          businessName: formData.businessName,
          email: formData.email,
          phone: formData.phone,
          industry: formData.industry,
        },
        "w_UlHiSTHa0atlBXY" // 🔹 Replace with EmailJS Public Key
      )
      .then(
        (response) => {
          console.log("SUCCESS!", response.status, response.text);
          alert("Your quote request has been sent!");
          setFormData({
            businessName: "",
            email: "",
            phone: "",
            industry: "",
            termsAccepted: false,
          });
          setLoading(false);
        },
        (err) => {
          console.error("FAILED...", err);
          alert("Something went wrong. Please try again later.");
          setLoading(false);
        }
      );
  };

  return (
    <section className="relative bg-gradient-to-br from-blue-900 to-blue-700 text-white overflow-hidden">
      {/* Background Video Overlay */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      >
        <source src="/assets/background.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="relative container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <div className="space-y-8">
            <h1 className="text-5xl lg:text-6xl font-serif font-bold leading-tight">
              Faraon Insurance
            </h1>
            <p className="text-xl lg:text-2xl leading-relaxed opacity-90">
              We are in the business of helping people protect what matters
              most. Comprehensive insurance solutions for trucking, workers
              compensation, and general liability in South Florida.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/quotes"
                className="bg-white text-primary px-8 py-4 rounded-lg font-bold uppercase hover:bg-gray-100 transition-colors text-center"
              >
                Get a Quote
              </Link>
              <Link
                to="/contact"
                className="bg-primary/80 text-white px-8 py-4 rounded-lg font-bold uppercase hover:bg-blue-700 transition-colors text-center border-2 border-highlight hover:border-blue-800"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Quote Form */}
          <div className="bg-white text-gray-800 p-8 rounded-xl shadow-2xl">
            <h2 className="text-2xl font-serif font-bold mb-2 text-primary">
              Get a Workers Comp Quote
            </h2>
            <p className="text-sm text-gray-600 mb-6">
              * Indicates required field
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  name="businessName"
                  placeholder="Company Name *"
                  value={formData.businessName}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  required
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email *"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  required
                />
              </div>
              <div>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number *"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  required
                />
              </div>
              <div>
                <input
                  type="text"
                  name="industry"
                  placeholder="Type of Industry *"
                  value={formData.industry}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  required
                />
              </div>
              <div className="flex items-start space-x-2">
                <input
                  type="checkbox"
                  name="termsAccepted"
                  checked={formData.termsAccepted}
                  onChange={handleInputChange}
                  className="mt-1"
                  required
                />
                <label className="text-sm text-gray-700">
                  I agree to the terms and conditions provided by the company.
                  By providing my phone number, I consent to receive text
                  messages from the business.
                </label>
              </div>

              {/* Disclaimer */}
              <div className="text-xs text-gray-500 space-y-2">
                <p>
                  Disclaimer: By providing my phone number to “Faraon Industries
                  Inc.”, I agree and acknowledge that “Supreme Limo Service” may
                  send text messages to my wireless phone number for any
                  purpose. Message and data rates may apply. Message frequency
                  will vary, and you will be able to Opt-out by replying “STOP”.
                  For more information on how your data will be handled please
                  see our privacy policy.
                </p>
                <p>
                  <strong>Privacy Policy:</strong> No mobile information will be
                  shared with third parties/affiliates for marketing/promotional
                  purposes. All the ab`ove categories exclude text messaging
                  originator opt-in data and consent; this information will not
                  be shared with any third parties.
                </p>
                <p className="flex items-center gap-1">
                  🔒 Your information is secure.
                </p>
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-white py-4 rounded-lg font-bold uppercase hover:bg-blue-800 transition-colors"
                disabled={loading}
              >
                {loading ? "Sending..." : "Get A Quote"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
