import React from 'react';
import { Target, Users, Heart } from 'lucide-react';

const Mission = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-primary-dark mb-4">Our Mission</h2>
          <p className="text-primary-medium max-w-3xl mx-auto text-lg">
            ISAWC is dedicated to supporting students by making essential services more accessible and affordable. We help them navigate the U.S. healthcare system and gain access to quality dental and vision care without financial stress. Beyond health, we also connect students with trusted legal and professional services to guide them through academic, immigration, and personal challenges. Our mission is to empower every student to live, learn, and grow with confidence and peace of mind.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="text-center p-6">
            <Target className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-3 text-primary-dark">Our Vision</h3>
            <p className="text-primary-medium">
              To create a supportive healthcare and legal environment where international students can thrive during their academic journey in the U.S.
            </p>
          </div>

          <div className="text-center p-6">
            <Users className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-3 text-primary-dark">Our Approach</h3>
            <p className="text-primary-medium">
              We bridge cultural and language gaps between international students and healthcare providers through personalized support.
            </p>
          </div>

          <div className="text-center p-6">
            <Heart className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-3 text-primary-dark">Our Values</h3>
            <p className="text-primary-medium">
              Cultural sensitivity, accessibility, and dedicated support for our international student community guide everything we do.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;