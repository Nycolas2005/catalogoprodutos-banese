import React from 'react';
import Image from 'next/image';
import dados from "./dados-mock-card.json";

type Produto = {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
  stock: number;
  image: string;
}

const produtos: Produto[] = dados as unknown as Produto[];

const Card: React.FC = () => {
  return (
    <div className="container mx-auto mt-6 px-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {produtos.map((produto) => (
          <article key={produto.id} className="bg-white rounded overflow-hidden shadow-lg">
            <div className="relative w-full h-56">
              <Image src={produto.image || 'https://picsum.photos/seed/fallback/400/400'} alt={produto.name} fill className="object-cover" />
            </div>
            <div className="px-6 py-4">
              <h3 className="font-bold text-lg mb-2">{produto.name}</h3>
              <p className="text-black text-sm line-clamp-3">{produto.description}</p>
            </div>
            <div className="px-6 pb-4 flex items-center justify-between">
              <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-black">${produto.price.toFixed(2)}</span>
              <span className="text-sm text-black">Estoque: {produto.stock}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Card;