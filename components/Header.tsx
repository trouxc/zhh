import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full text-center py-6 bg-gray-900 shadow-lg">
      <h1 className="text-4xl font-bold text-white tracking-wider">
        <span className="text-blue-400">صانع</span> السمنار الإحترافي
      </h1>
      <p className="text-gray-400 mt-2 text-lg">Professional Seminar Generator</p>
      <p className="text-gray-300 mt-4">
        حوّل أفكارك إلى عروض تقديمية مذهلة
        <span className="block text-sm text-gray-500 mt-1">
          Turn your ideas into stunning presentations
        </span>
      </p>
    </header>
  );
};

export default Header;