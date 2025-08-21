import { Link } from 'react-router-dom';
import { Truck, HardHat, Shield, Car, FileText } from 'lucide-react';

const QuoteOptions = () => {
  const options = [
    {
      title: 'Trucking Insurance',
      icon: Truck,
      description: 'Commercial trucking coverage for your fleet',
      link: '/trucking-insurance-quote',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      title: 'Workers Compensation',
      icon: HardHat,
      description: 'Protect your employees and business',
      link: '/workers-compensation-quote',
      color: 'bg-green-100 text-green-600'
    },
    {
      title: 'General Liability',
      icon: Shield,
      description: 'Comprehensive business protection',
      link: '/general-liability-insurance-quote',
      color: 'bg-purple-100 text-purple-600'
    },
    {
      title: 'Auto Insurance',
      icon: Car,
      description: 'Vehicle coverage for your business',
      link: '/auto-insurance-quote',
      color: 'bg-orange-100 text-orange-600'
    },
    {
      title: 'Insurance Bonds',
      icon: FileText,
      description: 'Surety and performance bonds',
      link: '/insurance-bond-quote',
      color: 'bg-red-100 text-red-600'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-gray-800 mb-4">
            Get a Free Insurance Quote
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our comprehensive insurance options tailored for your business needs
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {options.map((option, index) => (
            <div key={index} className="group">
              <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 text-center h-full flex flex-col">
                <div className={`w-20 h-20 ${option.color} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}>
                  <option.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {option.title}
                </h3>
                <p className="text-gray-600 mb-6 flex-grow">
                  {option.description}
                </p>
                <Link 
                  to={option.link}
                  className="bg-primary text-white py-3 px-6 rounded-lg font-bold uppercase hover:bg-blue-800 transition-colors"
                >
                  Get Quote
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuoteOptions;