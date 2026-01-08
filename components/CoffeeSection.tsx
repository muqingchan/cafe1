
import React from 'react';
import { DRINKS } from '../constants';

const CoffeeSection: React.FC = () => {
  return (
    <section id="menu" className="bg-orange-50/50 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h3 className="text-3xl font-serif text-orange-900 mb-2">咖啡师的仪式感</h3>
          <p className="text-orange-700/60">Selected Beans & Handcrafted Brews</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {DRINKS.map((drink) => (
            <div key={drink.id} className="bg-white p-4 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-orange-100/50">
              <div className="aspect-square overflow-hidden rounded-xl mb-4">
                <img src={drink.image} alt={drink.name} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-xl font-medium text-orange-900">{drink.name}</h4>
                <span className="text-orange-600 font-serif">¥{drink.price}</span>
              </div>
              <p className="text-sm text-orange-700/60 mb-4 line-clamp-2">{drink.description}</p>
              <button className="w-full py-2 rounded-lg border border-orange-200 text-orange-800 hover:bg-orange-800 hover:text-white transition-all text-sm font-medium">
                点一杯
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoffeeSection;
