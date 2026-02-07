import React from 'react';
import { Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "As an international student from India, I was worried about finding affordable dental care. ISAWC helped me find a dentist who understood my needs and cultural preferences.",
      author: "Priya S.",
      role: "Graduate Student from India"
    },
    {
      quote: "The team at ISAWC explained the U.S. healthcare system in my native language and helped me get the vision care I needed. They made me feel at home.",
      author: "Liu W.",
      role: "Undergraduate Student from China"
    },
    {
      quote: "Finding healthcare services in a new country was overwhelming, but ISAWC guided me through every step. Their support was invaluable.",
      author: "Carlos M.",
      role: "PhD Student from Brazil"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-primary-dark mb-4">International Student Stories</h2>
          <p className="text-primary-medium max-w-2xl mx-auto">
            Hear from international students who found quality healthcare through our services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-primary-lightest p-8 rounded-lg">
              <Quote className="h-8 w-8 text-primary mb-4" />
              <p className="text-primary-dark mb-6 italic">"{testimonial.quote}"</p>
              <div>
                <p className="font-semibold text-primary">{testimonial.author}</p>
                <p className="text-primary-medium">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;