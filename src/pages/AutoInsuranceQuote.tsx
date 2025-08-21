import React, { useState } from "react";
import { Car } from "lucide-react";

const AutoInsuranceQuote = () => {
  const [formData, setFormData] = useState({
    businessName: "",
    contactName: "",
    phone: "",
    email: "",
    vehicleCount: "",
    vehicleType: "",
    businessUse: "",
    driversCount: "",
    yearsInBusiness: "",
    priorClaims: "",
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Auto insurance quote form submitted:", formData);
    // Add your form submission logic here (e.g., API call)
  };

  return (
    <div className="pt-8 pb-20">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Car size={32} />
          </div>
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-800 mb-6">
            Auto Insurance Quote
          </h1>
          <p className="text-xl text-gray-600">
            Comprehensive vehicle coverage for your business fleet
          </p>
        </div>

        {/* Main content layout: Flex container for form and image */}
        <div className="flex flex-col lg:flex-row gap-8 items-start max-w-6xl mx-auto">
          {/* Form Section - Takes up half the width on large screens */}
          <div className="bg-white rounded-xl shadow-lg p-8 w-full lg:w-1/2 order-2 lg:order-1">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="businessName"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Business Name *
                  </label>
                  <input
                    type="text"
                    id="businessName"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleInputChange}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="contactName"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Contact Name *
                  </label>
                  <input
                    type="text"
                    id="contactName"
                    name="contactName"
                    value={formData.contactName}
                    onChange={handleInputChange}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Phone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="vehicleCount"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Number of Vehicles *
                  </label>
                  <select
                    id="vehicleCount"
                    name="vehicleCount"
                    value={formData.vehicleCount}
                    onChange={handleInputChange}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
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
                <div>
                  <label
                    htmlFor="vehicleType"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Primary Vehicle Type *
                  </label>
                  <select
                    id="vehicleType"
                    name="vehicleType"
                    value={formData.vehicleType}
                    onChange={handleInputChange}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select vehicle type</option>
                    <option value="cars">Passenger Cars</option>
                    <option value="vans">Vans</option>
                    <option value="pickup-trucks">Pickup Trucks</option>
                    <option value="delivery-trucks">Delivery Trucks</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="businessUse"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Business Use *
                  </label>
                  <select
                    id="businessUse"
                    name="businessUse"
                    value={formData.businessUse}
                    onChange={handleInputChange}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select business use</option>
                    <option value="service">Service calls</option>
                    <option value="delivery">Delivery</option>
                    <option value="sales">Sales visits</option>
                    <option value="commuting">Employee commuting</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="driversCount"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Number of Drivers *
                  </label>
                  <select
                    id="driversCount"
                    name="driversCount"
                    value={formData.driversCount}
                    onChange={handleInputChange}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select driver count</option>
                    <option value="1">1 driver</option>
                    <option value="2-5">2-5 drivers</option>
                    <option value="6-10">6-10 drivers</option>
                    <option value="11-25">11-25 drivers</option>
                    <option value="26+">26+ drivers</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="yearsInBusiness"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Years in Business
                  </label>
                  <select
                    id="yearsInBusiness"
                    name="yearsInBusiness"
                    value={formData.yearsInBusiness}
                    onChange={handleInputChange}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    <option value="">Select years in business</option>
                    <option value="new">New business</option>
                    <option value="1-3">1-3 years</option>
                    <option value="4-10">4-10 years</option>
                    <option value="11+">11+ years</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="priorClaims"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Prior Auto Claims
                  </label>
                  <select
                    id="priorClaims"
                    name="priorClaims"
                    value={formData.priorClaims}
                    onChange={handleInputChange}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    <option value="">Select claim history</option>
                    <option value="none">No prior claims</option>
                    <option value="1">1 claim in past 5 years</option>
                    <option value="2-3">2-3 claims in past 5 years</option>
                    <option value="4+">4+ claims in past 5 years</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-800 text-white py-4 rounded-lg font-bold uppercase hover:bg-orange-700 transition-colors text-lg"
              >
                Get My Auto Insurance Quote
              </button>
            </form>
          </div>

          {/* Image Section - Takes up half the width on large screens */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2">
            <img
              src="https://static.toiimg.com/thumb/msid-109923642,width-400,resizemode-4/109923642.jpg"
              alt="A fleet of commercial vehicles, including a van and a truck, representing auto insurance"
              className="w-full h-auto object-cover rounded-xl shadow-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AutoInsuranceQuote;
