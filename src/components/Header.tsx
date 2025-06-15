
import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="fixed top-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-7xl -translate-x-1/2 rounded-full bg-white/5 border border-white/10 backdrop-blur-lg">
      <div className="mx-auto flex h-16 items-center justify-between px-6">
        <Link to="/">
          <span className="text-2xl font-semibold text-white">PriceWise</span>
        </Link>
      </div>
    </header>
  );
};

export default Header;
