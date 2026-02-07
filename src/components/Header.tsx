import React from 'react';
import { Menu, X, LogIn, UserPlus } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-gradient-to-r from-blue-500 to-cyan-400 shadow-lg fixed w-full top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-4 cursor-pointer hover:opacity-90 transition flex-1"
            onClick={scrollToTop}
          >
            <img src="/ISAWC.png" alt="ISAWC Logo" className="h-16 w-auto brightness-125" />
            <span className="text-2xl md:text-3xl lg:text-4xl font-bold text-white uppercase tracking-wide">
              INTERNATIONAL STUDENT ASSOCIATION OF WORLD CITIZENS INC
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-3">
              <Link
                to="/provider-onboarding"
                className="flex items-center gap-2 px-6 py-2 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition"
              >
                <UserPlus className="h-5 w-5" />
                Provider Onboarding
              </Link>
              <a
                href="https://isawc.org/member-login"
                className="flex items-center gap-2 px-6 py-2 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition"
              >
                <LogIn className="h-5 w-5" />
                Login
              </a>
            </div>

            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6 text-white" /> : <Menu className="h-6 w-6 text-white" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            <div className="flex flex-col space-y-4">
              <Link
                to="/provider-onboarding"
                className="flex items-center gap-2 px-4 py-2 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition w-fit"
                onClick={() => setIsMenuOpen(false)}
              >
                <UserPlus className="h-5 w-5" />
                Provider Onboarding
              </Link>
              <a
                href="https://isawc.org/member-login"
                className="flex items-center gap-2 px-4 py-2 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition w-fit"
              >
                <LogIn className="h-5 w-5" />
                Login
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;