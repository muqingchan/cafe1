
import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import BookSection from './components/BookSection';
import CoffeeSection from './components/CoffeeSection';
import AIRecommendation from './components/AIRecommendation';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col selection:bg-orange-200 selection:text-orange-900">
      <Navigation />
      <main className="flex-grow">
        <Hero />
        
        {/* Subtle Decorative Quote Section */}
        <section className="py-24 bg-white text-center px-4">
          <span className="text-orange-300 text-3xl mb-4 block">“</span>
          <p className="text-3xl md:text-4xl font-serif text-orange-900 leading-relaxed max-w-3xl mx-auto">
            书香是咖啡最好的<span className="italic text-orange-500">伴侣</span>，<br/>
            而你是这个角落最美好的<span className="underline decoration-orange-200">注脚</span>。
          </p>
          <span className="text-orange-300 text-3xl mt-4 block">”</span>
        </section>

        <BookSection />
        <CoffeeSection />
        
        {/* Gallery / Vibe Section */}
        <section className="py-20 grid grid-cols-2 md:grid-cols-4 h-[600px]">
          <div className="overflow-hidden">
            <img src="https://picsum.photos/seed/vibe1/600/800" alt="Vibe 1" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </div>
          <div className="overflow-hidden">
             <img src="https://picsum.photos/seed/vibe2/600/800" alt="Vibe 2" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </div>
          <div className="overflow-hidden">
             <img src="https://picsum.photos/seed/vibe3/600/800" alt="Vibe 3" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </div>
          <div className="overflow-hidden">
             <img src="https://picsum.photos/seed/vibe4/600/800" alt="Vibe 4" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </div>
        </section>

        <AIRecommendation />
      </main>
      <Footer />
    </div>
  );
};

export default App;
