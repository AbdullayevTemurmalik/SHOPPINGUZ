import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ShoppingBag, ArrowRight, Star, Zap, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroWebp from '../assets/hero.webp';

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <div className="relative h-[100vh] flex items-center overflow-hidden bg-[#020617] perspective-1000">
      {/* Background with Parallax */}
      <motion.div 
        style={{ y: y1, opacity }}
        className="absolute inset-0 z-0"
      >
        <img 
          src={heroWebp} 
          alt="Luxury Background" 
          className="w-full h-full object-cover scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#020617] via-[#020617]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent" />
      </motion.div>

      {/* Animated Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-10">
        <motion.div 
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -right-[10%] w-[60%] h-[60%] bg-blue-500/10 blur-[150px] rounded-full"
        />
      </div>

      <div className="container mx-auto px-8 relative z-20">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-3 bg-white/5 border border-white/10 backdrop-blur-md px-6 py-2 rounded-full mb-8 shadow-2xl"
            >
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
              </span>
              <span className="text-blue-400 text-xs font-black tracking-[0.3em] uppercase">Premium To'plam 2026</span>
            </motion.div>
            
            <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black text-white leading-[0.9] mb-8 tracking-tighter">
              KELAJAK <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-600 animate-gradient">
                STYLE
              </span>.
            </h1>
            
            <p className="text-gray-400 text-base sm:text-lg md:text-2xl mb-12 max-w-2xl font-medium leading-relaxed">
              O'zbekistondagi eng eksklyuziv boutique platformasi. Biz shunchaki sotmaymiz, biz hayot tarzingizni o'zgartiramiz.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Link to="/products" className="w-full sm:w-auto">
                <motion.button 
                  whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(59, 130, 246, 0.5)" }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto px-10 py-5 bg-blue-600 text-white rounded-[24px] font-black text-lg md:text-xl flex items-center justify-center space-x-3 shadow-2xl transition-all"
                >
                  <ShoppingBag className="w-6 h-6" />
                  <span>Xaridni Boshlang</span>
                </motion.button>
              </Link>
              
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto px-10 py-5 bg-white/5 hover:bg-white/10 text-white border border-white/10 backdrop-blur-xl rounded-[24px] font-black text-lg md:text-xl flex items-center justify-center space-x-3 transition-all"
              >
                <div className="w-8 h-8 md:w-10 md:h-10 bg-white/10 rounded-full flex items-center justify-center">
                  <Play className="w-4 h-4 md:w-5 md:h-5 fill-white" />
                </div>
                <span>Showreel</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient Decor */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#020617] to-transparent z-30" />
      
      {/* Side Decorative Text */}
      <div className="absolute right-[-100px] top-1/2 -translate-y-1/2 rotate-90 hidden xl:block">
        <span className="text-[120px] font-black text-white/5 whitespace-nowrap select-none">
          SHOPPINGUZ EXCLUSIVE
        </span>
      </div>
    </div>
  );
};

export default Hero;
