
import React, { useState } from 'react';
import { getAIRecommendation } from '../services/geminiService';
import { Recommendation } from '../types';

const AIRecommendation: React.FC = () => {
  const [mood, setMood] = useState('');
  const [coffeePref, setCoffeePref] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Recommendation | null>(null);

  const handleRecommend = async () => {
    if (!mood || !coffeePref) return;
    setLoading(true);
    try {
      const rec = await getAIRecommendation(mood, coffeePref);
      setResult(rec);
    } catch (error) {
      console.error("AI Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai" className="py-24 px-6 bg-gradient-to-b from-white to-orange-50">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-orange-100">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/2 p-10 bg-orange-900 text-white flex flex-col justify-center">
            <h3 className="text-3xl font-serif mb-4">灵感配对引擎</h3>
            <p className="text-orange-200/80 mb-8 font-light leading-relaxed">
              输入你此时此刻的心情和偏好的咖啡风味，让AI为你在这个角落寻找最完美的精神慰藉。
            </p>
            <div className="space-y-6">
              <div>
                <label className="block text-xs uppercase tracking-widest text-orange-300 mb-2">此刻心情</label>
                <input 
                  type="text" 
                  value={mood}
                  onChange={(e) => setMood(e.target.value)}
                  placeholder="如：慵懒的午后、略带忧伤、充满斗志..."
                  className="w-full bg-orange-800/50 border border-orange-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 ring-orange-400 placeholder:text-orange-300/50"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-orange-300 mb-2">咖啡偏好</label>
                <input 
                  type="text" 
                  value={coffeePref}
                  onChange={(e) => setCoffeePref(e.target.value)}
                  placeholder="如：浓郁苦味、清新花果香、奶香十足..."
                  className="w-full bg-orange-800/50 border border-orange-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 ring-orange-400 placeholder:text-orange-300/50"
                />
              </div>
              <button 
                onClick={handleRecommend}
                disabled={loading}
                className="w-full bg-orange-300 text-orange-950 font-bold py-3 rounded-xl hover:bg-orange-200 transition-all disabled:opacity-50 shadow-lg"
              >
                {loading ? 'AI店长思考中...' : '生成我的专属灵感'}
              </button>
            </div>
          </div>
          
          <div className="md:w-1/2 p-10 flex flex-col justify-center items-center relative min-h-[400px]">
            {loading ? (
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-orange-200 border-t-orange-800 rounded-full animate-spin"></div>
                <p className="text-orange-800/60 font-serif italic">正在为你调配文字与咖啡...</p>
              </div>
            ) : result ? (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="text-center mb-6">
                  <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded uppercase tracking-tighter mb-2 inline-block">Recommended For You</span>
                  <h4 className="text-2xl font-serif text-orange-900 mb-1">《{result.bookTitle}》</h4>
                  <p className="text-orange-700/60 text-sm">作者：{result.author}</p>
                </div>
                <div className="flex items-center gap-4 p-4 bg-orange-50 rounded-2xl mb-6">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">☕</div>
                  <div>
                    <p className="text-xs text-orange-500 font-bold uppercase tracking-widest">推荐搭配</p>
                    <p className="text-orange-900 font-medium">{result.coffeePairing}</p>
                  </div>
                </div>
                <div className="relative">
                   <span className="absolute -top-4 -left-2 text-4xl text-orange-200 font-serif opacity-50">“</span>
                   <p className="text-orange-800 leading-relaxed italic text-sm relative z-10 px-4">
                     {result.reason}
                   </p>
                   <span className="absolute -bottom-6 -right-2 text-4xl text-orange-200 font-serif opacity-50">”</span>
                </div>
              </div>
            ) : (
              <div className="text-center px-10">
                <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-6 text-orange-200 text-4xl italic font-serif">S</div>
                <h4 className="text-xl font-serif text-orange-900 mb-2">等候你的心情</h4>
                <p className="text-orange-700/40 text-sm">填写左侧信息，开启一段奇妙的AI书香旅程</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIRecommendation;
