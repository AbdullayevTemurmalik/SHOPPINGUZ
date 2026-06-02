import React from 'react';
import { useSelector } from 'react-redux';
import ProductCard from '../components/ProductCard';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const Wishlist = () => {
  const wishlistItems = useSelector(state => state.wishlist.items);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-[#020617] min-h-screen pt-32 md:pt-40 pb-20"
    >
      <div className="container mx-auto">
        <div className="mb-12 md:mb-20">
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-black text-white tracking-tighter mb-4 uppercase">Favorites.</h1>
          <p className="text-gray-500 text-lg md:text-xl max-w-lg font-medium">Sizga ma'qul kelgan barcha eksklyuziv mahsulotlar to'plami.</p>
        </div>

        {wishlistItems.length === 0 ? (
          <div className="text-center py-24 md:py-40 bg-white/[0.02] border border-white/5 rounded-[40px] md:rounded-[60px]">
            <div className="inline-flex p-8 md:p-12 bg-white/5 rounded-[40px] md:rounded-[50px] mb-6 md:mb-8 border border-white/10">
              <Heart className="w-12 h-12 md:w-20 md:h-20 text-gray-800" />
            </div>
            <h3 className="text-3xl md:text-4xl font-black text-white mb-4">Ro'yxat bo'sh</h3>
            <p className="text-gray-400 mb-8 md:mb-12 text-base md:text-lg">Sizga yoqqan mahsulotlarni yurakcha orqali qo'shing.</p>
            <Link to="/products">
              <button className="px-8 md:px-10 py-4 md:py-5 bg-blue-600 text-white rounded-[20px] md:rounded-[24px] font-black text-lg md:text-xl shadow-xl shadow-blue-600/30 hover:bg-blue-500 transition-all flex items-center space-x-3 mx-auto">
                <ShoppingBag className="w-6 h-6" />
                <span>Katalogni ko'rish</span>
              </button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-12">
            {wishlistItems.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Wishlist;
