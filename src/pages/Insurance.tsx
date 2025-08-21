import React from 'react';
import { Truck, HardHat, Shield, Car, FileText, Building } from 'lucide-react';

const Insurance = () => {
  const insuranceTypes = [
    {
      title: 'Commercial Trucking Insurance',
      icon: Truck,
      description: 'Comprehensive coverage for your commercial trucking operations',
      features: [
        'Primary Liability Coverage',
        'Physical Damage Protection',
        'Cargo Insurance',
        'Non-Trucking Liability',
        'Occupational Accident Insurance'
      ],
      color: 'bg-blue-100 text-blue-600'
    },
    {
      title: 'Workers Compensation',
      icon: HardHat,
      description: 'Essential protection for your employees and business',
      features: [
        'Medical Coverage for Work Injuries',
        'Lost Wage Replacement',
        'Disability Benefits',
        'Return-to-Work Programs',
        'Legal Protection'
      ],
      color: 'bg-green-100 text-green-600'
    },
    {
      title: 'General Liability Insurance',
      icon: Shield,
      description: 'Broad protection against third-party claims',
      features: [
        'Bodily Injury Coverage',
        'Property Damage Protection',
        'Product Liability',
        'Professional Liability',
        'Legal Defense Costs'
      ],
      color: 'bg-purple-100 text-purple-600'
    },
    {
      title: 'Commercial Auto Insurance',
      icon: Car,
      description: 'Vehicle coverage for your business fleet',
      features: [
        'Liability Coverage',
        'Collision Protection',
        'Comprehensive Coverage',
        'Uninsured Motorist Protection',
        'Rental Reimbursement'
      ],
      color: 'bg-orange-100 text-orange-600'
    },
    {
      title: 'Surety Bonds',
      icon: FileText,
      description: 'Performance and payment bonds for contractors',
      features: [
        'Performance Bonds',
        'Payment Bonds',
        'Bid Bonds',
        'License & Permit Bonds',
        'Court Bonds'
      ],
      color: 'bg-red-100 text-red-600'
    },
    {
      title: 'Commercial Property Insurance',
      icon: Building,
      description: 'Protection for your business property and assets',
      features: [
        'Building Coverage',
        'Equipment Protection',
        'Inventory Coverage',
        'Business Interruption',
        'Extra Expense Coverage'
      ],
      color: 'bg-indigo-100 text-indigo-600'
    }
  ];

  return (
    <div className="pt-8">
      {/* Hero Section */}
      <section 
        className="relative py-20 bg-cover bg-center" 
        style={{ backgroundImage: `url('https://www.fr8.in/blog/wp-content/uploads/2023/03/CTTI.png')` }}
      >
        {/* Overlay to ensure text is readable */}
        <div className="absolute inset-0 bg-blue-900 opacity-60"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto text-white">
            <h1 className="text-4xl lg:text-5xl font-serif font-bold mb-6">
              Insurance Solutions
            </h1>
            <p className="text-xl lg:text-2xl leading-relaxed">
              Comprehensive insurance coverage designed to protect your business, 
              employees, and assets in today's challenging business environment.
            </p>
          </div>
        </div>
      </section>

      {/* Insurance Types */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-gray-800 mb-4">
              Our Insurance Products
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tailored coverage solutions for businesses across South Florida
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {insuranceTypes.map((insurance, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-8">
                <div className={`w-16 h-16 ${insurance.color} rounded-full flex items-center justify-center mb-6`}>
                  <insurance.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  {insurance.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {insurance.description}
                </p>
                <ul className="space-y-2">
                  {insurance.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3 flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insurance Carriers */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-gray-800 mb-4">
              Our Insurance Partners
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We work with top-rated insurance carriers to provide you with the best coverage and rates
            </p>
          </div>
          
          {/* <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800">Our Trusted Partners</h2>
            <p className="mt-2 text-lg text-gray-600">We work with the best carriers in the industry to find you the perfect coverage.</p>
          </div> */}
      
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-center">
            {[
              { name: 'Cover Whale', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpKqIfl0yPBbo-yJtfKc2vOprzyxEcoDfh_w&s' },
              { name: 'Next Insurance', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPINXa6gDrIhTklF2Hjf8KZ_bVX2TsoZOZ2A&s' },
              { name: 'Progressive', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQd-1jrhqgHcUvmZGRBWIs8AEjc4DYYvMcFRw&s' },
              { name: 'Travelers', url: 'https://logos-world.net/wp-content/uploads/2023/05/Travelers-Logo.jpg' },
              { name: 'The Hartford', url: 'data:image/png;base64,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' },
              { name: 'Liberty Mutual', url: 'data:image/png;base64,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' },
              { name: 'Nationwide', url: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASwAAACoCAMAAABt9SM9AAAAw1BMVEX///8AV6kfGRoAAAAASqQAUacATaXF0ORuj8IAR6MAVKjk6vMARKIKAAA5brMANZ2rvdoWDg+Pjo56eXkAOZ4AQaEUDA0APJ/a2dpkYWL3+Piwr68AP6A+Oz1DP0AAT6ZVU1WjoaLx9Pm7yeDq6uqAnMjMzMzP2ekcX6zg4ODh5/HY4O2outhLeLcvaLCestSdnJxehL1OS0xqaGmPp85agbyKo8wYXazBwMGsq6uFg4Q1MTIqJifExMV0lMRGdLUALZtlhW86AAAMfElEQVR4nO2dC3vpShSGh0QICaFuDW01RBDXVlu1i/3/f9WZWy6SiWLvc+ixvudpyciMmdeaNWtmIhACgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAj0w2WNt8al6/BDZC1Kmta9dC1+hroNZTxrjy5djR+hcWmB/1UvXY0foWwVs0J26tL1+AmytA/yMHm7dEV+gt7aDnlI2ZeuyA+QU5vQx+r4whW5ehWWk7xKDcssQeRwWNuaIqvUY6FRyblwZa5b5kB5yo+dd3rglAoXrs51a5qRtwjNmEVlq+aFq3PVeldkYlQ7dmRATHpAVi1Dh0E2FqLZ0yUrc+2yM5qFH5wlO3yfXrQ21y1Te6Kefckjhu3kkrW5cs2UGjEs9MYHwcXikrW5ck2Zx0IyP55sL1eXa5elKWx6o/CEHUwNE+XKKl3rGxV5wnR5wdpctaztU4qZVDbHkz5ml6vOVctRFTnPXJbh9b4ngCWUW1OKoxqjNPN6nwp7O0KllDdUaDD//u6tYmkAS6SljIN1p8GCUX+zsAHLWSKpmks2v9hiw9ZjdJNrfzlVeVIU7489aOF1PUMlOxNGw6VHEViFRigb/atl/9v6/6fKZVJxhVv8phIs4wab5my9VzgsNZpVvjlYYVqaRv7POKx3HxZ9ArD2aDkaXe3zYM0A1gFaY5UGWF43NHyfBbDCtBgWW6WRlcFhZQHWAVrMv6NslV0zU/DiLIAloFVUaevdKg8nANYBWgO2AW1VOQQvBANYAlocFqpyk7J4PoAVp5XdsW6IBpElGYAVlzKQ2fiXiywjAyyBMnzt3YhsfQEsAauFzC4EKeT38wGsmPIfqM1X3dX9fAArJgUPh3yf3t6/khtgxYTNKddmJ7r7q30AK9YLd8F6A9pfdAdYUWXsYPXdD0eZAFZUT2TjqyrcqAdYQlg74ZVYACsGi8RYs6olyAewosqQ64oKwl0vgBVVnq6/T3OCfCfCWj0Ttfxjc44P58dUsPf8+Xeui17N+7GycS3iqVT9iuBtD8dZ9NK1bkNQ2Imw7iSqoXds0sMjmtjfy/YHesHl3EXSmqTwiujszrxnfjajqd8EpTTG0gQAToWlp7HKD96xKeHDJFi9IZbXxnI6rd8nnHiC+vQNI81v4kRdBKuyWj3oq1XUtuKwBkFKRqaR6EzwbbmzYKWlT358ENZXyOoeMax6J+HEE3QarDr6tIb3aBNJjsHK79yax8oussts1Xj3PQ9WWuIlHYT1UA5e20i6Londyml6lHTpJZKWCKuMWvcP5hGwisjReMOdGZsYZt9jxZ0Jq8571NGwUHO9/hsuC6Hnu89oUiKsF7PVmjd7UaclgoVcjXusAmOC4kH8mbDSEvu0jof1byoR1vChZ6LmczRZCIvTwu6d90MUQ3AurHSZHu/BMjfPlflz4E4fE2H1P+fzVS/etv6pxjfsN80IrP6683Bf4cY07NxVYqwSYCFXzWNYI+T8FoXv6CxY+ic1LVq5EKzhPXbn2DFJ0poc4scyPQ8L13zNH4kq5ET897Dipd7f3b2uaLIkkaBtRZ4wxxSEJo/k2YbGKh2WzaSFSp3hMIA1/CXp5XJdlx5iAcO3sNAI05IdPDNMuIT7DFhSa0URDfdgVaS6Z3S0nVLaF4FU0b1BrJf2XipLL8wKpXpdqnyxZBpE+aWGBj+WRt6QO0w8ZjD/Kd3VPVh99gnRwlsoSUmw0EjOk70KSxSRnguLRk3lxzAs0qoy+ZxJA6RVMqwea06Z/te/kMfB799kzHyts0c0p8XNKRp8zl0IFuWYLtdJTJLmsHo0TWcUkwffRFiooGTIPKcrNq3zYNFKkWArsCzcdR4+m73hnFB7iXVDHxZxZDix06EtYnEqA6uzHPVXhFpev+qQlHIH8QI2IVgSNZ+H+1/sfdjpGFu9XGnNv/QDA88BWNjL0x2dsdBrnQcLdzoWbIV8VotPEZ8lLyU8GnqwWA+mp1b8LiYxJ9hfPZTZ0EGKLf/yMZJCvtijD4t+KA9kkGh+lTmsIf+gsO6JbcZd+zewzA9U1Ogmxd+EheiH+RoLHcxej+Bgs0ARLNoIjnWt057F3REptecVR/q51KPDHCNKXiE258OiFeBvKnFY9HMy/bRgVnYsLKs97WrJX9Cp5QtnwWKetx+G1Zt36Ojku2QRrL1Qg6LgsOo0yYs2aLNbxHzKj9RESMcksZ0Hi8DzLYcUTmBhV1d+6W/6m02//5UO5hnHw1Iz00FenAlLyyuFc2ChV+pEQ7BeJX8kSoYVGswQtx8Gi/ce4qNIE6kh3ZFDCX8sOAd1+SiART4sf4rY5y6OjjtsXYT17ISwLbkbaoOcmryUp6Xy8ugcWMz2yaDNgHyx9Qhd1w/B4hC4aJ80GazOXgp1UTqinKgP5L3Qh0U7uxfWNkOw8DjrKzrh/hYW0jLIqCV+ExqH+HnVtU6HhT5p5/H875qyk17W87X+jWVxLqETBLDo+bjv4SEXG5VE3owEJD6sTdiyNhwWyV1+DPTrZFiDmoUKH0lfpGDzIePpdFi0qf5gRbvjmjSzKR2AheohV9ILjXlRWNS1f9GeRIzI90AerFDQjmvFg1L6JgkNPQ5Wjt6n7j1husOm2jFWx8AaSgGskMXMD1kWHQFpf+JkaIMFsLygtuyNA9zV+U7Pn0RwsKSgfqiTm4/JC0LJsAyVTqIPworrCFi04WFYdKTuBaMh9d/kZDOARQlLr0Myx6VPewmw2JSdRhYvLLr1XSWFRV8naWZL8oPSX+QdO02SSGZQp8JykFnTDuwU/AksFMCiVqR3Wqu1FIyGr3VBBE9PqJNU+iq1AxGsDSuI+Kln9tTcg8VmNv7Ax2A1WVjvBTCnBqXjKcqpB26R9UewVkGA3efV1NOBZX1KQSARTKRfwrPGR5QECwWEKBd+QhB7zINyvAiezZP8wqP7Gt/C6moDVz1wW79TYUnl8HS+o9MRmlWT9Rs8hNW9MVsvB7AkfyS/89Yn6hJ3XkJY9ziHzmLwrzrO/Mlh4VQWqK19n3nvw0L9NCu9LEnJO3SJ3VDOpxZq8pcKT4RV6XQ6Lyv/sPfSIQns+ZpsUNwNEU57YVh6X5JOVrjw0TM5j8eIzXsWN957LpgcMBujcwAGa0XKZh2JZmZBlUlS1yzbKs0W0Cq0AJ6IVq+kHz7OD/ieJFiWlrHbmcHfgnWq+vP1+lkwLDU3m1AMZBKx8zebzSp++qHiWyYrIJz+zXZu4miYkp3CtJH4Teh/GdZ1KhGWLdvkSrakfAArDMvVyN59IWndAWCFYaGiTCOHhG4MsPZgue1DN18DWAGs7KSAbO3AbZ8AVgBrVNMWFr8xsEgmwAp1QzWlVnMfSsI0WrDqd8uwcmrXmGpyUlSalQFWAMtp2yRwyCQsldpJ18DdJCw0ZQs0jvg+WUmGdaOwnOqBsXCReHHlbcJC2+T7ci+1PMDag4WmcsJYmC3ZEwVg7cFCU/FYaGnY628TYoebhJXNv9mzELiQJiqxuHENYPmWpWW0mqwO4j0xy7+e4qgix/X/hqUq+5J5ZLXVnFF3uRjEGj/54E+sD1mJqf1/hpU1ouLr7oUGu01+bImm6kde5jiW2Rjf5q81LKvCeBR+FkWoRUnYpeAW1EK9C3+IyKotk9YibkKmNXKdbLdLfM54PJvNlu+2vc3lBuqbYFXZmpZqcmq6W2yX467j3hA5Z1JMadVApVKpWtNkWW03Gm1NrZVEOxZGRslvHcNe7Aba79JvbbqY3cYPyxjtzLTbzTruqGBFW2wVXKdriExnpqpeUGG53Vnuo30bo2ChWHs7/UcwzW1bK7rB8fvuL1bpmtVNlaanx0eFhVLlmVzHQtXM9jaMC2VzWkmebO1TnLU1SHmn2zvb6I5zv2/mtudmThucYhquGut45seNjIyjovg2Kknq1jJxMoXb+IFIu5Z36MB25DzYfJ9qpW2Ay50tUuqHfRM/bPFWVeV2qaG2SdcaGfbbJDdzv8ljGcUax2Vk8raR7S6VG5k2ujh8f1cmqLtolAYLO5evNtRc92CoWUjJ9F4iXTnnhR434rOwzLyyKBU9iyoYi1qjsZslhmAFRSH3e3CL29uI3veVai8ippS1841G3hb6MSvzhPvsaJK7HWsKaWuILGQ0mzQa1d0yui1mpjJF5OwWNxKIHi9nWcRT7IFtOIEVDTJPy8FJQewNyZktMqVqqT3YLXKLRVGrpcS9E8Rlut2ZncOyZ1mwKRAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQP+l/gGX7iCIFfGL5AAAAABJRU5ErkJggg==' },
              { name: 'CNA Insurance', url: 'https://images.seeklogo.com/logo-png/31/1/cna-financial-corporation-logo-png_seeklogo-316792.png' },
              { name: 'Zurich', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMsNB2yuDs9FVM6HHvDcjJtWoCBWSJSV02sw&s' },
              { name: 'Great American', url: 'https://www.afginc.com/system/files-encrypted/nasdaq_kms/inline-images/GAIG_Logo_WEB_Full_Color_0.jpg' }
            ].map((carrier, index) => (
              <div key={index} className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow flex items-center justify-center h-24">
                <img 
                  src={carrier.url} 
                  alt={`${carrier.name} Logo`} 
                  className="h-full w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
    <section className="py-20 bg-blue-100 text-black">
  <div className="container mx-auto px-4">
    {/* Heading + paragraph */}
    <div className="text-center mb-12">
      <h2 className="text-4xl font-serif font-bold mb-6">
        Ready to Protect Your Business?
      </h2>
      <p className="text-xl mb-8 max-w-3xl mx-auto">
        Get a customized insurance quote tailored to your specific business needs 
        and industry requirements.
      </p>
    </div>

    {/* Buttons */}
    <div className="text-center mt-8">
      <a
        href="/quotes"
        className="bg-primary text-white px-8 py-4 rounded-lg font-bold uppercase hover:bg-blue-700 transition-colors inline-block mr-4"
      >
        Get Your Quote
      </a>
      <a
        href="/contact"
        className="border-2 border-primary text-primary px-8 py-4 rounded-lg font-bold uppercase hover:bg-primary hover:text-white transition-colors inline-block"
      >
        Contact Us
      </a>
    </div>
  </div>
</section>

    </div>
  );
};

export default Insurance;