
import React from 'react';
import { BOOKS } from '../constants';

const BookSection: React.FC = () => {
  return (
    <section id="books" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
        <div>
          <h3 className="text-3xl font-serif text-orange-900 mb-2">本周主理人推书</h3>
          <p className="text-orange-700/60">每一本都值得在午后慢慢品读</p>
        </div>
        <button className="text-orange-800 border-b border-orange-800 pb-1 hover:text-orange-500 hover:border-orange-500 transition-all">查看全部馆藏</button>
      </div>
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
        {BOOKS.map((book) => (
          <div key={book.id} className="group cursor-pointer">
            <div className="relative aspect-[2/3] overflow-hidden rounded-lg shadow-md transition-all group-hover:shadow-2xl group-hover:-translate-y-2 mb-4 bg-gray-100">
              <img src={book.cover} alt={book.title} className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button className="bg-white text-orange-900 px-4 py-2 rounded-full text-sm font-medium">详情</button>
              </div>
            </div>
            <h4 className="text-lg font-medium text-orange-900 group-hover:text-orange-600 transition-colors">{book.title}</h4>
            <p className="text-sm text-orange-700/70 mb-1">{book.author}</p>
            <div className="flex justify-between items-center">
              <span className="text-orange-800 font-serif">¥{book.price}</span>
              <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded">{book.category}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BookSection;
