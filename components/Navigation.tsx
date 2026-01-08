
import React from 'react';

const Navigation: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-orange-100 px-6 py-4 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-orange-700 rounded-full flex items-center justify-center text-white shadow-lg">
          <span className="font-serif text-xl italic">S</span>
        </div>
        <h1 className="text-2xl font-serif font-bold text-orange-900 tracking-tight">栞与啡</h1>
      </div>
      <div className="hidden md:flex gap-8 text-orange-800 font-medium">
        <a href="#hero" className="hover:text-orange-500 transition-colors">首页</a>
        <a href="#books" className="hover:text-orange-500 transition-colors">书架</a>
        <a href="#menu" className="hover:text-orange-500 transition-colors">咖啡</a>
        <a href="#ai" className="hover:text-orange-500 transition-colors underline decoration-orange-300 decoration-2 underline-offset-4">AI灵感</a>
      </div>
      <button className="bg-orange-800 text-white px-6 py-2 rounded-full hover:bg-orange-700 transition-all shadow-md active:scale-95">
        立即订座
      </button>
    </nav>
  );
};

export default Navigation;
