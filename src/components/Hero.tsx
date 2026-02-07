import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="pt-20 bg-gradient-to-b from-primary-lightest to-white">
      <div className="container mx-auto px-4 py-20">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold text-primary-dark mb-6">
              Dental, Vision & Legal Services for Students
            </h1>
            <p className="text-lg text-primary-dark mb-8">
              ISAWC builds a strong support network for students by offering affordable dental and vision care options, reliable legal and professional services, housing and employment resources, and practical guidance throughout their academic journey in the U.S.
            </p>
          </div>
          <div className="md:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80" 
              alt="Diverse group of international students" 
              className="rounded-lg shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;