import React, { useState } from 'react';
import { Truck } from 'lucide-react';

const TruckingQuote = () => {
  const [formData, setFormData] = useState({
    businessName: '',
    contactName: '',
    phone: '',
    email: '',
    dotNumber: '',
    vehicleCount: '',
    operatingRadius: '',
    cargoType: '',
    yearEstablished: '',
    annualRevenue: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Trucking quote form submitted:', formData);
    // Add your form submission logic here (e.g., API call)
  };

  return (
    <div className="pt-8 pb-20">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Truck size={32} />
          </div>
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-800 mb-6">
            Trucking Insurance Quote
          </h1>
          <p className="text-xl text-gray-600">
            Get comprehensive commercial trucking insurance coverage for your fleet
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
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="dotNumber" className="block text-sm font-semibold text-gray-700 mb-2">
                    DOT Number *
                  </label>
                  <input
                    type="text"
                    id="dotNumber"
                    name="dotNumber"
                    value={formData.dotNumber}
                    onChange={handleInputChange}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="vehicleCount" className="block text-sm font-semibold text-gray-700 mb-2">
                    Number of Vehicles *
                  </label>
                  <select
                    id="vehicleCount"
                    name="vehicleCount"
                    value={formData.vehicleCount}
                    onChange={handleInputChange}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select vehicle count</option>
                    <option value="1">1 vehicle</option>
                    <option value="2-5">2-5 vehicles</option>
                    <option value="6-10">6-10 vehicles</option>
                    <option value="11-25">11-25 vehicles</option>
                    <option value="26+">26+ vehicles</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="operatingRadius" className="block text-sm font-semibold text-gray-700 mb-2">
                    Operating Radius *
                  </label>
                  <select
                    id="operatingRadius"
                    name="operatingRadius"
                    value={formData.operatingRadius}
                    onChange={handleInputChange}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select operating radius</option>
                    <option value="local">Local (50 miles)</option>
                    <option value="regional">Regional (200 miles)</option>
                    <option value="interstate">Interstate</option>
                    <option value="nationwide">Nationwide</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="cargoType" className="block text-sm font-semibold text-gray-700 mb-2">
                    Primary Cargo Type *
                  </label>
                  <input
                    type="text"
                    id="cargoType"
                    name="cargoType"
                    value={formData.cargoType}
                    onChange={handleInputChange}
                    placeholder="e.g., General freight, Refrigerated goods, etc."
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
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
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label htmlFor="annualRevenue" className="block text-sm font-semibold text-gray-700 mb-2">
                    Annual Revenue
                  </label>
                  <select
                    id="annualRevenue"
                    name="annualRevenue"
                    value={formData.annualRevenue}
                    onChange={handleInputChange}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-4 rounded-lg font-bold uppercase hover:bg-blue-700 transition-colors text-lg"
              >
                Get My Trucking Insurance Quote
              </button>
            </form>
          </div>

          {/* Image Section - Takes up half the width on large screens */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2">
            <img
              src="https://trailstoneinsurancegroup.com/wp-content/uploads/2024/03/Vehicle-insurance.png"
              alt="A large commercial truck on the road"
              className="w-full h-auto object-cover rounded-xl shadow-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TruckingQuote;