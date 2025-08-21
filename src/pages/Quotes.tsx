import React from 'react';
import QuoteOptions from '../components/QuoteOptions';

const Quotes = () => {
  return (
    <div className="pt-8">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-800 mb-6">
            Insurance Quotes
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get competitive insurance quotes tailored to your business needs. 
            Our experienced team will help you find the right coverage at the right price.
          </p>
        </div>
      </div>
      <QuoteOptions />
    </div>
  );
};

export default Quotes;