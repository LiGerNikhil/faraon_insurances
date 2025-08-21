// src/pages/TermsAndConditions.tsx
import React from "react";

const TermsAndConditions: React.FC = () => {
  return (
    <div className="container mx-auto py-12 px-6 lg:px-8 max-w-5xl">
      {/* Header Section */}
      <header className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900 leading-tight mb-4">Terms and Conditions</h1>
        <p className="text-lg text-gray-600">
          By accessing, browsing or otherwise using this website, you agree to be bound by these Terms and Conditions.
        </p>
      </header>

      {/* Main Content Sections */}
      <div className="bg-white p-8 rounded-lg shadow-lg">
        {/* General Terms Section */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-gray-200 pb-2">Acceptance of Terms</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            By accessing, browsing or otherwise using this website <strong className="font-semibold text-gray-900">www.faraoninsurances.com</strong>, you agree to be bound by all of the Terms and Conditions (“terms”) included below.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Faraon Insurance reserves the right to modify, alter or update these terms at any time. When the terms are modified, the changes will appear in this document and will be effective immediately. If you use this site after any change in the terms, you agree to be bound by all of the changes. You should check this page for changes each time you access this site.
          </p>
        </section>

        {/* Informational Content Section */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-gray-200 pb-2">Informational Content</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            The information contained in this site is not intended nor implied to be a substitute for financial or legal advice relating to your specific situation.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Any description of coverage on this site does not represent any coverage provided on any insurance policy you may have purchased through this agency, or any current or future policy you may own. To confirm the coverage provided on a specific policy you currently own or are considering purchasing, you should contact the agency or insurance carrier that issued, or may issue, the policy. In addition, for complete coverage details, including conditions, limits and losses not covered, read your policy and all endorsements.
          </p>
          <p className="text-gray-700 leading-relaxed">
            No coverage can be bound nor changes made to your new or existing policy unless you have received a written binder of insurance from our office. A form submitted from this site does not constitute a binding coverage agreement.
          </p>
        </section>

        {/* Links Section */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-gray-200 pb-2">Links to External Websites</h2>
          <p className="text-gray-700 leading-relaxed">
            Faraon Insurance may provide links from this site to other internet websites owned by third parties. Faraon Insurance does not endorse, sponsor, warranty or represent any of these websites or their content, products, services or privacy policies. You agree that Faraon Insurance is not responsible for the ramifications of your use of any of these third-party sites.
          </p>
        </section>

        {/* Disclaimer Section */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-gray-200 pb-2">Disclaimer and Limitation of Liability</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            All content and services available to you on and through this site are provided “as is” without warranty or condition of any kind, either express or implied, including, but not limited to, the accuracy, completeness, timeliness, non-infringement, merchantability or fitness for a particular purpose. Your use of this site is at your own risk.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            You agree that the owners of this site exclusively reserve the right and may, at any time and without notice and any liability to you, modify or discontinue this site and its services or delete the data you provide, whether temporarily or permanently. This agency has no responsibility or liability for the timeliness, deletion, failure to store, inaccuracy, or improper delivery of any data or information.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Neither the agency, InsuranceSplash, LLC, nor any of its affiliates, officers, employees, directors, licensors or any third party shall be liable to you or anyone else for any loss, damage or injury caused in whole or part from the use of this website, a decision made or action taken in reliance on the information contained herein, in the event of any failure or interruption of this site, or resulting from the act or omission of any other party involved in creating this site or the information contained herein, or from any other cause relating to your access to, inability to access, or use of the site or the information herein.
          </p>
        </section>
      </div>
    </div>
  );
};

export default TermsAndConditions;