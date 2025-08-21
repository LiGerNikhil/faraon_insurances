import React from 'react';
import { Award, Users, MapPin, Clock, Phone, Mail } from 'lucide-react';

const About = () => {
  const teamMembers = [
    {
      name: 'Maria Faraon',
      title: 'Founder & Principal Agent',
      image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Licensed insurance professional with over 8 years of experience in commercial insurance.'
    },
    {
      name: 'Carlos Rodriguez',
      title: 'Commercial Lines Specialist',
      image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Specializing in trucking and transportation insurance with extensive industry knowledge.'
    },
    {
      name: 'Ana Martinez',
      title: 'Workers Compensation Expert',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Dedicated to helping businesses protect their employees with comprehensive workers comp coverage.'
    }
  ];

  return (
    <div className="pt-8">
     <section
  className="relative py-20 bg-cover bg-center"
  style={{ backgroundImage: `url('https://www.klmmgmt.com/wp-content/uploads/2024/03/about-us.jpg')` }}
>
  {/* Overlay to ensure text is readable */}
  <div className="absolute inset-0 bg-blue-900 opacity-60"></div>

  <div className="container mx-auto px-4 relative z-10">
    <div className="text-center max-w-4xl mx-auto text-white">
      <h1 className="text-4xl lg:text-5xl font-serif font-bold mb-6">
        About Faraon Insurance
      </h1>
      <p className="text-xl lg:text-2xl leading-relaxed">
        Your trusted insurance partner in South Florida since 2016,
        providing comprehensive coverage solutions for businesses of all sizes.
      </p>
    </div>
  </div>
</section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-serif font-bold text-gray-800 mb-6">
                Our Story
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
            <p>
              In our agency, we take great pride in the quality of service we provide for our customers. 

Whether our clients need help filing a claim, processing a payment, or just understanding their insurance coverage we'll always be there ready to help.
            </p>
             <p>We know our clients and we know insurance, so our clients enjoy the peace of mind that comes with knowing their insurance agency can help them regardless of how big, small, unique, or specific their insurance needs are. With the years of experience we bring to the table there isn't much we haven't seen before, and you never know when that's going to come in handy.

Thanks for taking the time to learn more about our agency and please feel free to contact us any time about anything.
</p>
                <p>
                  Today, we specialize in commercial trucking insurance, workers compensation, 
                  and general liability coverage, serving businesses across Miramar, Miami-Dade, 
                  Broward, and throughout South Florida. Our commitment to personal service 
                  and industry expertise has made us the go-to choice for businesses seeking 
                  reliable insurance protection.
                </p>
              </div>
            </div>
            <div>
              <img 
                src="https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Faraon Insurance Office"
                className="rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-gray-800 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These core values guide everything we do and drive our commitment to excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <Award className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-3">Excellence</h3>
              <p className="text-gray-600">
                We strive for excellence in every interaction and deliver the highest quality service to our clients.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <Users className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-3">Partnership</h3>
              <p className="text-gray-600">
                We build lasting partnerships with our clients, becoming trusted advisors for their insurance needs.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-3">Local Expertise</h3>
              <p className="text-gray-600">
                Our deep knowledge of Florida's business environment gives us unique insight into local insurance needs.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <Clock className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-3">Reliability</h3>
              <p className="text-gray-600">
                Our clients can count on us to be there when they need us most, with responsive and dependable service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-gray-800 mb-4">
              Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet the licensed professionals dedicated to protecting your business
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {teamMembers.map((member, index) => (
              <div key={index} className="text-center">
                <img 
                  src={member.image}
                  alt={member.name}
                  className="w-48 h-48 rounded-full mx-auto mb-6 object-cover shadow-lg"
                />
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {member.name}
                </h3>
                <p className="text-primary font-semibold mb-4">
                  {member.title}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-blue-100 text-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold mb-6">
              Ready to Work with Us?
            </h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Experience the Faraon Insurance difference. Contact us today for a personalized consultation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <Phone className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Call Us</h3>
              <p className="text-lg">(850) 518-9363</p>
            </div>
            <div className="text-center">
              <Mail className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Email Us</h3>
              <p className="text-lg">faraoninsurance@gmail.com</p>
            </div>
            <div className="text-center">
              <MapPin className="w-12 h-12 mx-auto mb-4 text-black" />
              <h3 className="text-xl font-bold mb-2 text-black">Visit Us</h3>
              <p className="text-lg text-black">Miramar, FL 33025</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <a 
              href="/contact" 
              className="bg-primary text-white px-8 py-4 rounded-lg font-bold uppercase hover:bg-blue-700 transition-colors inline-block"
            >
              Get Started Today
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;