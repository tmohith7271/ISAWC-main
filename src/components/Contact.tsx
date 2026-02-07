import React from 'react';
import { Mail, MapPin, Facebook, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-primary-lightest">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-primary-dark mb-4">Contact Us</h2>
          <p className="text-primary-medium max-w-2xl mx-auto">
            Have questions? We're here to help. Reach out to us through any of these channels.
          </p>
        </div>

        <div className="max-w-lg mx-auto">
          <h3 className="text-xl font-semibold mb-6 text-primary-dark">Get in Touch</h3>
          <div className="space-y-4">
            <div className="flex items-center">
              <Mail className="h-5 w-5 text-primary mr-3" />
              <span className="text-primary-medium">contact@isawc.org</span>
            </div>
            <div className="flex items-center">
              <MapPin className="h-5 w-5 text-primary mr-3" />
              <span className="text-primary-medium">Jacksonville, FL</span>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-semibold mb-4 text-primary-dark">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/profile.php?id=61574386033367" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-dark">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="https://x.com/Isawc_org" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-dark">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="https://www.linkedin.com/company/isawcorg" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-dark">
                <Linkedin className="h-6 w-6" />
              </a>
              <a href="https://www.instagram.com/isawc_org" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-dark">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="https://www.youtube.com/@ISAWC" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-dark">
                <Youtube className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;