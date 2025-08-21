import React, { useState } from 'react';
import { Shield } from 'lucide-react';

const GeneralLiabilityQuote = () => {
  const [formData, setFormData] = useState({
    businessName: '',
    contactName: '',
    phone: '',
    email: '',
    industry: '',
    employees: '',
    annualRevenue: '',
    yearsInBusiness: '',
    location: '',
    priorClaims: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('General liability quote form submitted:', formData);
    // Add your form submission logic here (e.g., API call)
  };

  return (
    <div className="pt-8 pb-20">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Shield size={32} />
          </div>
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-800 mb-6">
            General Liability Insurance Quote
          </h1>
          <p className="text-xl text-gray-600">
            Comprehensive business protection against third-party claims and lawsuits
          </p>
        </div>

        {/* Main content layout: Flex container for form and image */}
        <div className="flex flex-col lg:flex-row gap-8 items-start max-w-6xl mx-auto">
          
          {/* Form Section - Takes up half the width on large screens */}
          <div className="bg-white rounded-xl shadow-lg p-8 w-full lg:w-1/2 order-2 lg:order-1">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="businessName" className="block text-sm font-semibold text-gray-700 mb-2">
                    Business Name *
                  </label>
                  <input
                    type="text"
                    id="businessName"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleInputChange}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="contactName" className="block text-sm font-semibold text-gray-700 mb-2">
                    Contact Name *
                  </label>
                  <input
                    type="text"
                    id="contactName"
                    name="contactName"
                    value={formData.contactName}
                    onChange={handleInputChange}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="industry" className="block text-sm font-semibold text-gray-700 mb-2">
                  Industry/Business Type *
                </label>
                <input
                  type="text"
                  id="industry"
                  name="industry"
                  value={formData.industry}
                  onChange={handleInputChange}
                  placeholder="e.g., Retail, Professional Services, Contracting, etc."
                  className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="employees" className="block text-sm font-semibold text-gray-700 mb-2">
                    Number of Employees *
                  </label>
                  <select
                    id="employees"
                    name="employees"
                    value={formData.employees}
                    onChange={handleInputChange}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select employee count</option>
                    <option value="0">No employees (sole proprietor)</option>
                    <option value="1-5">1-5 employees</option>
                    <option value="6-10">6-10 employees</option>
                    <option value="11-25">11-25 employees</option>
                    <option value="26-50">26-50 employees</option>
                    <option value="50+">50+ employees</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="annualRevenue" className="block text-sm font-semibold text-gray-700 mb-2">
                    Annual Revenue *
                  </label>
                  <select
                    id="annualRevenue"
                    name="annualRevenue"
                    value={formData.annualRevenue}
                    onChange={handleInputChange}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select annual revenue</option>
                    <option value="under100k">Under $100,000</option>
                    <option value="100k-500k">$100,000 - $500,000</option>
                    <option value="500k-1m">$500,000 - $1,000,000</option>
                    <option value="1m-5m">$1,000,000 - $5,000,000</option>
                    <option value="5m+">Over $5,000,000</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="yearsInBusiness" className="block text-sm font-semibold text-gray-700 mb-2">
                    Years in Business *
                  </label>
                  <select
                    id="yearsInBusiness"
                    name="yearsInBusiness"
                    value={formData.yearsInBusiness}
                    onChange={handleInputChange}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select years in business</option>
                    <option value="new">New business (less than 1 year)</option>
                    <option value="1-3">1-3 years</option>
                    <option value="4-10">4-10 years</option>
                    <option value="11-20">11-20 years</option>
                    <option value="20+">Over 20 years</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="location" className="block text-sm font-semibold text-gray-700 mb-2">
                    Business Location *
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="City, State"
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="priorClaims" className="block text-sm font-semibold text-gray-700 mb-2">
                  Prior General Liability Claims
                </label>
                <select
                  id="priorClaims"
                  name="priorClaims"
                  value={formData.priorClaims}
                  onChange={handleInputChange}
                  className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="">Select claim history</option>
                  <option value="none">No prior claims</option>
                  <option value="1">1 claim in past 5 years</option>
                  <option value="2-3">2-3 claims in past 5 years</option>
                  <option value="4+">4+ claims in past 5 years</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-800 text-white py-4 rounded-lg font-bold uppercase hover:bg-purple-700 transition-colors text-lg"
              >
                Get My General Liability Quote
              </button>
            </form>
          </div>

          {/* Image Section - Takes up half the width on large screens */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvcyoDVk_vfdkCn8rlsJLDSlQ949sDJpvp1g&s"
              alt="A businessman and a businesswoman shaking hands, representing business protection"
              className="w-full h-auto object-cover rounded-xl shadow-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeneralLiabilityQuote;