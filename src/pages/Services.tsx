import {
  CheckCircle,
  Users,
  Phone,
  Award,
  Mail,
  CreditCard,
  ShieldCheck,
  MessageSquare,
} from "lucide-react";
import { Link } from "react-router-dom"; // Import Link for internal routing

const Services = () => {
  const services = [
    {
      title: "Risk Assessment",
      description:
        "Comprehensive analysis of your business risks and insurance needs.",
      features: [
        "Industry-specific risk evaluation",
        "Coverage gap analysis",
        "Custom recommendations",
      ],
    },
    {
      title: "Policy Management",
      description:
        "Complete management of your insurance policies and renewals.",
      features: [
        "Policy review and optimization",
        "Renewal management",
        "Claims assistance",
      ],
    },
    {
      title: "Consultation Services",
      description:
        "Expert guidance on insurance matters and compliance requirements.",
      features: [
        "Regulatory compliance guidance",
        "Coverage consultation",
        "Industry expertise",
      ],
    },
    {
      title: "Claims Support",
      description: "Dedicated support throughout the claims process.",
      features: [
        "Claims filing assistance",
        "Claim status monitoring",
        "Settlement negotiation",
      ],
    },
  ];

  const onlineServices = [
    {
      title: "Contact Us",
      description:
        "Reach out to our dedicated team for questions, support, or general inquiries.",
      features: [
        "Fast response time",
        "Dedicated representatives",
        "Multiple contact channels",
      ],
      icon: Mail,
      link: "/contact",
      color: "text-blue-600",
    },
    {
      title: "Make a Payment",
      description:
        "Securely pay your insurance premiums online with ease and confidence.",
      features: [
        "Credit/Debit card payments",
        "Secure transactions",
        "Instant confirmation",
      ],
      icon: CreditCard,
      link: "/make-payment",
      color: "text-green-600",
    },
    {
      title: "Proof of Insurance",
      description:
        "Request and download your official proof of insurance anytime, anywhere.",
      features: ["Instant access", "Official documents", "Easy to share"],
      icon: ShieldCheck,
      link: "/proof-of-insurance",
      color: "text-purple-600",
    },
    {
      title: "Free Consultation",
      description:
        "Schedule a free consultation with our insurance experts to discuss your needs.",
      features: ["Expert guidance", "No obligations", "Tailored advice"],
      icon: MessageSquare,
      link: "/contact",
      color: "text-orange-600",
    },
  ];

  return (
    <div className="pt-8 pb-10">
      {/* Hero Section */}
      {/* Hero Section */}
      <section
        className="relative py-20 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://www.fr8.in/blog/wp-content/uploads/2023/03/CTTI.png')`,
        }}
      >
        {/* Overlay to ensure text is readable */}
        <div className="absolute inset-0 bg-blue-900 opacity-60"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto text-white">
            <h1 className="text-4xl lg:text-5xl font-serif font-bold mb-6">
              Our Services
            </h1>
            <p className="text-xl lg:text-2xl leading-relaxed">
              Comprehensive insurance services tailored to protect your
              business, employees, and assets in today&apos;s challenging
              business environment.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow"
              >
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center text-gray-700"
                    >
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-gray-800 mb-4">
              Why Choose Faraon Insurance?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We provide exceptional service and expertise to businesses across
              South Florida
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-6">
                <Users size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Personal Service
              </h3>
              <p className="text-gray-600">
                Dedicated agents who know your business and industry
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-6">
                <Award size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Licensed Professionals
              </h3>
              <p className="text-gray-600">
                Fully licensed and experienced insurance professionals
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                24/7 Support
              </h3>
              <p className="text-gray-600">
                Round-the-clock support for claims and emergencies
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Proven Results
              </h3>
              <p className="text-gray-600">
                Track record of successful claims and satisfied clients
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Online Service Center */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-gray-800 mb-4">
              Online Service Center
            </h2>
            <p className="text-xl text-gray-600">How Can We Help You Today?</p>
          </div>

          {/* Detailed Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12">
            {onlineServices.map((service, index) => (
              <Link
                key={index}
                to={service.link}
                className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow block"
              >
                <div className="flex items-center mb-6">
                  <service.icon size={36} className={`${service.color} mr-4`} />
                  <h3 className="text-2xl font-bold text-gray-800">
                    {service.title}
                  </h3>
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature, fIndex) => (
                    <li
                      key={fIndex}
                      className="flex items-center text-gray-700"
                    >
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
