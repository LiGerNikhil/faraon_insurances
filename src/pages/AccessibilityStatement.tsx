// src/pages/AccessibilityStatement.tsx
import React from "react";

export default function AccessibilityStatement() {
  return (
    <div className="container mx-auto py-12 px-6 lg:px-8 max-w-5xl">
      {/* Header Section */}
      <header className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900 leading-tight mb-4">Accessibility Statement</h1>
        <p className="text-lg text-gray-600">
          Updated: August 2025.
        </p>
      </header>

      {/* Main Content Sections */}
      <div className="bg-white p-8 rounded-lg shadow-lg">
        {/* General Statement */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-gray-200 pb-2">General</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            www.faraoninsurancess.com strives to ensure that its services are accessible to people with disabilities. www.faraoninsurances.com has invested a significant amount of resources to help ensure that its website is made easier to use and more accessible for people with disabilities, with the strong belief that every person has the right to live with dignity, equality, comfort and independence.
          </p>
        </section>
        
        {/* Accessibility Features */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-gray-200 pb-2">Accessibility on www.faraoninsurances.com</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            www.faraoninsurancess.com makes available the UserWay Website Accessibility Widget that is powered by a dedicated accessibility server. The software allows www.faraoninsurances.com to improve its compliance with the Web Content Accessibility Guidelines (WCAG 2.1).
          </p>
          <p className="text-gray-700 leading-relaxed">
            The www.faraoninsurancess.com accessibility menu can be enabled by clicking the accessibility menu icon that appears on the corner of the page. After triggering the accessibility menu, please wait a moment for the accessibility menu to load in its entirety.
          </p>
        </section>

        {/* Disclaimer */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-gray-200 pb-2">Disclaimer</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            www.faraoninsurancess.com continues its efforts to constantly improve the accessibility of its site and services in the belief that it is our collective moral obligation to allow seamless, accessible and unhindered use also for those of us with disabilities.
          </p>
          <p className="text-gray-700 leading-relaxed">
            In an ongoing effort to continually improve and remediate accessibility issues, we also regularly scan www.faraoninsurances.com with UserWay's Accessibility Scanner to identify and fix every possible accessibility barrier on our site. Despite our efforts to make all pages and content on www.faraoninsurances.com fully accessible, some content may not have yet been fully adapted to the strictest accessibility standards. This may be a result of not having found or identified the most appropriate technological solution.
          </p>
        </section>

        {/* Here For You */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-gray-200 pb-2">Here For You</h2>
          <p className="text-gray-700 leading-relaxed">
            If you are experiencing difficulty with any content on www.faraoninsurances.com or require assistance with any part of our site, please contact us during normal business hours as detailed below and we will be happy to assist.
          </p>
        </section>

        {/* Contact Us */}
        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-gray-200 pb-2">Contact Us</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            If you wish to report an accessibility issue, have any questions or need assistance, please contact www.faraoninsurances.com Customer Support as follows:
          </p>
          <address className="not-italic text-gray-800 space-y-2">
            <strong>Email:</strong> <a href="mailto:info@faraoninsurances.com" className="text-blue-600 hover:underline">info@faraoninsurances.com</a>
          </address>
        </section>
      </div>
    </div>
  );
}