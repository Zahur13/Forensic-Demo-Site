import React from "react";

const { useState } = React;

// Header Component
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <i className="fas fa-microscope text-3xl icon-gradient"></i>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">NFF</h1>
              <p className="text-sm text-gray-600">
                National Forensic Foundation
              </p>
            </div>
          </div>

          <div className="hidden md:flex space-x-6">
            {[
              "Home",
              "About",
              "Services",
              "Careers",
              "News",
              "Government",
              "Knowledge",
              "Media",
              "Partners",
              "Contact",
            ].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <i className="fas fa-bars text-2xl"></i>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 space-y-2">
            {[
              "Home",
              "About",
              "Services",
              "Careers",
              "News",
              "Government",
              "Knowledge",
              "Media",
              "Partners",
              "Contact",
            ].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block text-gray-700 hover:text-blue-600 py-2"
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
