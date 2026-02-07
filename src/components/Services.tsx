import React from 'react';
import { Globe2, Eye, Heart, Users, FileText } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Globe2 className="h-12 w-12 text-primary" />,
      title: "Cultural Navigation",
      description: "We help international students understand and navigate the U.S. healthcare system with confidence."
    },
    {
      icon: <Eye className="h-12 w-12 text-primary" />,
      title: "Provider Network",
      description: "Access our network of multilingual healthcare providers who understand international students' needs."
    },
    {
      icon: <FileText className="h-12 w-12 text-primary" />,
      title: "Insurance Guidance",
      description: "Get expert assistance in understanding and selecting appropriate healthcare coverage for your visa status."
    },
    {
      icon: <Users className="h-12 w-12 text-primary" />,
      title: "Community Support",
      description: "Connect with other international students and access resources in multiple languages."
    }
  ];

  return (
    <section id="services" className="py-20 bg-primary-lightest">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-primary-dark mb-4">Our Services</h2>
          <p className="text-primary-dark max-w-2xl mx-auto">
            Specialized support for international students navigating healthcare in the United States.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-primary-dark mb-2">{service.title}</h3>
              <p className="text-primary-medium">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;