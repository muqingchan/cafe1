
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-[#2d241e]">
      <div className="absolute inset-0 opacity-40">
        <img 
          src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=80&w=2000" 
          alt="Cafe background" 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <span className="text-orange-200 uppercase tracking-[0.3em] text-sm mb-4 block animate-pulse">Bookmark & Coffee</span>
        <h2 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight">
          在这里，让文字与香醇<br/>
          <span className="italic text-orange-300">温柔拥抱</span>
        </h2>
        <p className="text-orange-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          栞（shī），书签也。在书页与咖啡之间，找回属于你的那一刻静谧。
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#books" className="bg-white text-orange-900 px-8 py-3 rounded-full font-medium hover:bg-orange-50 transition-all shadow-xl">探索书海</a>
          <a href="#menu" className="bg-transparent border border-white text-white px-8 py-3 rounded-full font-medium hover:bg-white/10 transition-all backdrop-blur-sm">精选咖啡</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
