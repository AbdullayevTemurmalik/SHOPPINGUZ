import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#020617] text-white pt-20 md:pt-32 pb-12 md:pb-16 border-t border-white/5 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute bottom-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute -bottom-1/2 -left-1/4 w-full h-full bg-blue-600/5 blur-[150px] rounded-full" />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-20 mb-16 md:mb-32">
          
          {/* Brand */}
          <div className="space-y-6 md:space-y-10 text-center sm:text-left">
            <Link to="/" className="flex items-center justify-center sm:justify-start space-x-3 md:space-x-4 group">
              <div className="w-10 h-10 md:w-14 md:h-14 bg-blue-600 rounded-xl md:rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-600/40 group-hover:rotate-12 transition-transform duration-500">
                <ShoppingBag className="w-6 h-6 md:w-8 md:h-8 text-white" />
              </div>
              <span className="text-2xl md:text-4xl font-black tracking-tighter">SHOPPING<span className="text-blue-500">UZ</span></span>
            </Link>
            <p className="text-gray-500 text-base md:text-lg leading-relaxed font-medium">
              O'zbekistondagi eng eksklyuziv butik platformasi. Biz faqat sifatni va uslubni qadrlaydiganlar uchun xizmat qilamiz.
            </p>
            <div className="flex justify-center sm:justify-start space-x-6">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -8, color: '#3b82f6' }}
                  className="text-gray-600 transition-colors"
                >
                  <Icon className="w-6 h-6" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links 1 */}
          <div className="text-center sm:text-left">
            <h4 className="text-[10px] md:text-xs font-black tracking-[0.3em] uppercase text-white mb-6 md:mb-10">Eksploratsiya</h4>
            <ul className="space-y-4 md:space-y-6">
              {['Bosh sahifa', 'Yangi kelganlar', 'Barcha mahsulotlar', 'Kategoriyalar', 'Chegirmalar'].map((item, i) => (
                <li key={i}>
                  <Link to="/" className="text-gray-500 hover:text-white transition-colors text-base md:text-lg font-medium group flex items-center justify-center sm:justify-start">
                    <span className="w-0 group-hover:w-4 h-[2px] bg-blue-500 mr-0 group-hover:mr-3 transition-all hidden sm:block" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links 2 */}
          <div className="text-center sm:text-left">
            <h4 className="text-[10px] md:text-xs font-black tracking-[0.3em] uppercase text-white mb-6 md:mb-10">Mijozlar Markazi</h4>
            <ul className="space-y-4 md:space-y-6">
              {['Yetkazib berish', 'To\'lov usullari', 'Qaytarish siyosati', 'Xavfsizlik', 'FAQ'].map((item, i) => (
                <li key={i}>
                  <a href="#" className="text-gray-500 hover:text-white transition-colors text-base md:text-lg font-medium group flex items-center justify-center sm:justify-start">
                    <span className="w-0 group-hover:w-4 h-[2px] bg-blue-500 mr-0 group-hover:mr-3 transition-all hidden sm:block" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="text-center sm:text-left">
            <h4 className="text-[10px] md:text-xs font-black tracking-[0.3em] uppercase text-white mb-6 md:mb-10">Bog'lanish</h4>
            <div className="space-y-6 md:space-y-8">
              <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-2 sm:space-y-0 sm:space-x-4 group">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white/5 rounded-xl md:rounded-2xl flex items-center justify-center border border-white/10 group-hover:bg-blue-600 transition-all">
                  <MapPin className="w-5 h-5 text-blue-500 group-hover:text-white" />
                </div>
                <div>
                  <p className="text-white font-bold mb-1 text-sm md:text-base">Manzil</p>
                  <p className="text-gray-500 text-sm md:text-base">Namangan, Algoritm IT Center</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-2 sm:space-y-0 sm:space-x-4 group">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white/5 rounded-xl md:rounded-2xl flex items-center justify-center border border-white/10 group-hover:bg-blue-600 transition-all">
                  <Phone className="w-5 h-5 text-blue-500 group-hover:text-white" />
                </div>
                <div>
                  <p className="text-white font-bold mb-1 text-sm md:text-base">Telefon</p>
                  <p className="text-gray-500 text-sm md:text-base">+998 (90) 696 79 99</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-12 md:pt-16 border-t border-white/5 flex flex-col lg:flex-row justify-between items-center gap-6 md:gap-10 text-center lg:text-left">
          <p className="text-gray-600 font-medium text-sm md:text-base">
            &copy; 2026 SHOPPINGUZ. Crafted by Luxury Digital Studio.
          </p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-gray-600 font-bold text-[10px] md:text-xs tracking-widest uppercase">
            <a href="#" className="hover:text-white transition-colors">Maxfiylik</a>
            <a href="#" className="hover:text-white transition-colors">Shartlar</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
