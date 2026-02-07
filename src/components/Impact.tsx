import React from 'react';
import { Users, Building2, HeartHandshake } from 'lucide-react';

const Impact = () => {
  return (
    <section className="py-20 bg-primary-lightest">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-primary-dark mb-4">Our Impact</h2>
          <p className="text-primary-medium max-w-2xl mx-auto">
            Making a real difference in students' lives through accessible healthcare
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <Users className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-bold text-primary-dark mb-4">Growing Community</h3>
            <p className="text-primary-medium">
              Our expanding network of international students supports and empowers each other, creating a community where everyone feels understood and cared for.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <Building2 className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-bold text-primary-dark mb-4">Trusted Partners</h3>
            <p className="text-primary-medium">
              We collaborate with culturally sensitive healthcare providers who understand international students' unique needs and perspectives.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <HeartHandshake className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-bold text-primary-dark mb-4">Meaningful Care</h3>
            <p className="text-primary-medium">
              Our commitment to affordable healthcare has helped countless students access essential medical services without financial strain.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Impact;