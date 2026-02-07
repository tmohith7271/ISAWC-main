import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Mission from './components/Mission';
import Impact from './components/Impact';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import ProviderOnboarding from './components/ProviderOnboarding';

function AppContent() {
  const location = useLocation();
  const isProviderOnboarding = location.pathname === '/provider-onboarding';

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        {isProviderOnboarding ? (
          <ProviderOnboarding />
        ) : (
          <>
            <Hero />
            <Mission />
            <Services />
            <Impact />
            <Testimonials />
            <Contact />
          </>
        )}
      </main>
      <footer className="bg-primary text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; {new Date().getFullYear()} ISAWC. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/*" element={<AppContent />} />
      </Routes>
    </Router>
  );
}

export default App;