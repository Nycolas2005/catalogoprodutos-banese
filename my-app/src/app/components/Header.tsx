import React from 'react';

const Header = () => {
  return (
     <div className="flex items-center justify-between p-4 border-b border-gray-300 dark:border-gray-700 mb-0">
      <h1 className="text-2xl font-medium ml-20">Fake Store</h1>
      <div className="flex gap-x-10 text-lg mr-20">
        <a href="#" className="relative inline-block group text-black no-underline">
          Produtos
          <span className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-gray-400 via-black-500 to-black transition-all duration-500 group-hover:w-full"></span>
        </a>
        <a href="/sobre" className="relative inline-block group text-black no-underline">
          API
          <span className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-gray-400 via-black-500 to-black transition-all duration-500 group-hover:w-full"></span>
        </a>
        <a href="/contato" className="relative inline-block group text-black no-underline">
          Contato
          <span className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-gray-400 via-black-500 to-black transition-all duration-500 group-hover:w-full"></span>
        </a>
      </div>
    </div>
  );
};

export default Header;
