import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Users, Clock, MapPin } from 'lucide-react';

const About = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <img 
              src="https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Faraon Insurance Agency Team"
              className="rounded-xl shadow-lg"
            />
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-serif font-bold text-gray-800 mb-6">
                About Our Agency
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Since 2016, Faraon Insurance has served Miramar, Florida and the surrounding 
                South Florida area with comprehensive insurance solutions. We specialize in 
                commercial trucking insurance, workers compensation, and general liability 
                coverage for businesses of all sizes.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Our experienced team understands the unique challenges facing Florida businesses 
                and works tirelessly to provide personalized insurance solutions that protect 
                what matters most to you.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-6 bg-blue-50 rounded-lg">
                <Award className="w-12 h-12 text-primary mx-auto mb-3" />
                <h4 className="font-bold text-gray-800 mb-2">Licensed & Certified</h4>
                <p className="text-sm text-gray-600">Fully licensed insurance professionals</p>
              </div>
              <div className="text-center p-6 bg-blue-50 rounded-lg">
                <Users className="w-12 h-12 text-primary mx-auto mb-3" />
                <h4 className="font-bold text-gray-800 mb-2">Personal Service</h4>
                <p className="text-sm text-gray-600">Dedicated support for every client</p>
              </div>
              <div className="text-center p-6 bg-blue-50 rounded-lg">
                <Clock className="w-12 h-12 text-primary mx-auto mb-3" />
                <h4 className="font-bold text-gray-800 mb-2">Fast Quotes</h4>
                <p className="text-sm text-gray-600">Quick turnaround on all quotes</p>
              </div>
              <div className="text-center p-6 bg-blue-50 rounded-lg">
                <MapPin className="w-12 h-12 text-primary mx-auto mb-3" />
                <h4 className="font-bold text-gray-800 mb-2">Local Expertise</h4>
                <p className="text-sm text-gray-600">Deep knowledge of Florida market</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/about" 
                className="bg-primary text-white px-8 py-3 rounded-lg font-bold uppercase hover:bg-blue-800 transition-colors text-center"
              >
                Learn More About Us
              </Link>
              <Link 
                to="/contact" 
                className="border-2 border-primary text-primary px-8 py-3 rounded-lg font-bold uppercase hover:bg-primary hover:text-white transition-colors text-center"
              >
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;