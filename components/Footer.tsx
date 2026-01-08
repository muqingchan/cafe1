
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-orange-950 text-white py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-3xl font-serif mb-6">栞与啡 <span className="text-orange-400">Shiori & Coffee</span></h2>
          <p className="text-orange-200/60 max-w-md leading-relaxed mb-8">
            我们不仅仅是一家咖啡馆，更是一个灵魂的休憩站。在这里，时间可以被慢放，灵感可以被捕捉，每一页书都是一段新生活的开始。
          </p>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full border border-orange-800 flex items-center justify-center hover:bg-orange-800 transition-colors cursor-pointer">We</div>
            <div className="w-10 h-10 rounded-full border border-orange-800 flex items-center justify-center hover:bg-orange-800 transition-colors cursor-pointer">Ins</div>
            <div className="w-10 h-10 rounded-full border border-orange-800 flex items-center justify-center hover:bg-orange-800 transition-colors cursor-pointer">X</div>
          </div>
        </div>
        
        <div>
          <h4 className="font-bold mb-6 text-orange-400 uppercase tracking-widest text-sm">开放时间</h4>
          <ul className="space-y-2 text-orange-200/80 font-light">
            <li>周一 - 周五: 09:00 - 21:00</li>
            <li>周六 - 周日: 10:00 - 22:30</li>
            <li>地址: 某市文艺创意园区 01号院</li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold mb-6 text-orange-400 uppercase tracking-widest text-sm">快速链接</h4>
          <ul className="space-y-2 text-orange-200/80 font-light">
            <li><a href="#" className="hover:text-white transition-colors">预约选座</a></li>
            <li><a href="#" className="hover:text-white transition-colors">加盟合作</a></li>
            <li><a href="#" className="hover:text-white transition-colors">版权声明</a></li>
            <li><a href="#" className="hover:text-white transition-colors">联系我们</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto border-t border-orange-900 mt-16 pt-8 text-center text-orange-200/40 text-xs">
        © 2024 栞与啡 Bookstore & Coffee. Built for the modern dreamers.
      </div>
    </footer>
  );
};

export default Footer;
