import React from 'react';

const Card = () => {
  return (
    <div className="grid-4 flex items-left mt-6 ml-20">
      <div className="max-w-sm rounded overflow-hidden shadow-lg">
        <div className="px-6 py-4">
          <div className="font-bold text-xl mb-2">Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops</div>
          <p className="text-gray-700 text-base">
            Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday
            essentials in the main compartment, and head out!
          </p>
             <img className="w-full" src="https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg" alt="Produto Exemplo" />

        </div>
        <div className="px-6 pt-4 pb-2"> 
          <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">$109.95</span>
          <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2"></span>
        </div>
      </div>
    </div>
  )
};

export default Card;