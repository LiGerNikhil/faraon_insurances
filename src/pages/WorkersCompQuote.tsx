import React, { useState } from 'react';
import { HardHat } from 'lucide-react';

const WorkersCompQuote = () => {
  const [formData, setFormData] = useState({
    businessName: '',
    contactName: '',
    phone: '',
    email: '',
    industry: '',
    employees: '',
    payroll: '',
    yearEstablished: '',
    priorClaims: '',
    currentCarrier: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Workers comp quote form submitted:', formData);
    // Add your form submission logic here (e.g., API call)
  };

  return (
    <div className="pt-8 pb-20">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <HardHat size={32} />
          </div>
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-800 mb-6">
            Workers Compensation Quote
          </h1>
          <p className="text-xl text-gray-600">
            Protect your employees and your business with comprehensive workers compensation coverage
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
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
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
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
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
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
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
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="industry" className="block text-sm font-semibold text-gray-700 mb-2">
                  Industry/Type of Work *
                </label>
                <input
                  type="text"
                  id="industry"
                  name="industry"
                  value={formData.industry}
                  onChange={handleInputChange}
                  placeholder="e.g., Construction, Manufacturing, Office work, etc."
                  className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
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
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select employee count</option>
                    <option value="1-5">1-5 employees</option>
                    <option value="6-10">6-10 employees</option>
                    <option value="11-25">11-25 employees</option>
                    <option value="26-50">26-50 employees</option>
                    <option value="51-100">51-100 employees</option>
                    <option value="100+">100+ employees</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="payroll" className="block text-sm font-semibold text-gray-700 mb-2">
                    Annual Payroll *
                  </label>
                  <select
                    id="payroll"
                    name="payroll"
                    value={formData.payroll}
                    onChange={handleInputChange}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select annual payroll</option>
                    <option value="under250k">Under $250,000</option>
                    <option value="250k-500k">$250,000 - $500,000</option>
                    <option value="500k-1m">$500,000 - $1,000,000</option>
                    <option value="1m-2m">$1,000,000 - $2,000,000</option>
                    <option value="2m+">Over $2,000,000</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="yearEstablished" className="block text-sm font-semibold text-gray-700 mb-2">
                    Year Business Established
                  </label>
                  <input
                    type="text"
                    id="yearEstablished"
                    name="yearEstablished"
                    value={formData.yearEstablished}
                    onChange={handleInputChange}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label htmlFor="priorClaims" className="block text-sm font-semibold text-gray-700 mb-2">
                    Prior Workers Comp Claims
                  </label>
                  <select
                    id="priorClaims"
                    name="priorClaims"
                    value={formData.priorClaims}
                    onChange={handleInputChange}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="">Select claim history</option>
                    <option value="none">No prior claims</option>
                    <option value="1-2">1-2 claims in past 5 years</option>
                    <option value="3+">3+ claims in past 5 years</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="currentCarrier" className="block text-sm font-semibold text-gray-700 mb-2">
                  Current Insurance Carrier
                </label>
                <input
                  type="text"
                  id="currentCarrier"
                  name="currentCarrier"
                  value={formData.currentCarrier}
                  onChange={handleInputChange}
                  placeholder="Name of current carrier (if applicable)"
                  className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-800 text-white py-4 rounded-lg font-bold uppercase hover:bg-green-700 transition-colors text-lg"
              >
                Get My Workers Compensation Quote
              </button>
            </form>
          </div>

          {/* Image Section - Takes up half the width on large screens */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2">
            <img
              src="data:image/jpeg;base64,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"
              alt="A construction worker with a hard hat, representing workers compensation insurance"
              className="w-full h-auto object-cover rounded-xl shadow-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkersCompQuote;