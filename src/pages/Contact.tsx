import Contact from '../components/Contact';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';

const ContactPage = () => {
  return (
    <div className="pt-1">
      {/* Hero Section */}
     <section
  className="relative bg-gradient-to-br from-primary/80 to-blue-800/80 text-white py-20 bg-cover bg-center"
  style={{ backgroundImage: "url('https://storage-asset.msi.com/template/images/contact_us/kv-contact-us-xs.jpg')" }}
>
  <div className="container mx-auto px-4 relative z-10">
    <div className="text-center max-w-4xl mx-auto">
      <h1 className="text-4xl lg:text-5xl font-serif font-bold mb-6">
        Contact Us
      </h1>
      <p className="text-xl lg:text-2xl leading-relaxed">
        Get in touch with our insurance experts. We're here to help protect your business 
        with the right coverage at competitive rates.
      </p>
    </div>
  </div>
  {/* Dark overlay to improve text visibility */}
  <div className="absolute inset-0 bg-black/40"></div>
</section>


      {/* Quick Contact Info */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Phone</h3>
              <p className="text-gray-600">(850) 518-9363</p>
              <p className="text-sm text-gray-500">Mon-Fri: 9am-8pm</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Email</h3>
              <p className="text-gray-600">faraoninsurance@gmail.com</p>
              <p className="text-sm text-gray-500">We respond within 24 hours</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Location</h3>
              <p className="text-gray-600">Miramar, FL 33025</p>
              <p className="text-sm text-gray-500">Serving South Florida</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Hours</h3>
              <p className="text-gray-600">Mon-Fri: 9am-8pm</p>
              <p className="text-sm text-gray-500">Weekend by appointment</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Component */}
      <Contact />

      {/* Service Areas */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-gray-800 mb-4">
              Service Areas
            </h2>
            <p className="text-xl text-gray-600">
              We proudly serve businesses throughout South Florida
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              'Miramar', 'Hollywood', 'Fort Lauderdale', 'Miami',
              'Pembroke Pines', 'Davie', 'Aventura', 'Hialeah',
              'Coral Springs', 'Plantation', 'Sunrise', 'Deerfield Beach',
              'Pompano Beach', 'Boca Raton', 'Delray Beach', 'West Palm Beach'
            ].map((city, index) => (
              <div key={index} className="text-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <p className="font-semibold text-gray-700">{city}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-lg text-gray-600 mb-4">
              Don't see your city listed? We serve businesses throughout South Florida.
            </p>
            <a 
              href="tel:(850) 518-9363" 
              className="bg-primary text-white px-8 py-3 rounded-lg font-bold uppercase hover:bg-blue-800 transition-colors inline-block"
            >
              Call to Confirm Coverage
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;