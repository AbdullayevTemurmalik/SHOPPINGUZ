import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Eye, Star, ArrowUpRight, Plus, Minus } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, updateQuantity, removeFromCart } from '../store/slices/cartSlice';
import { toggleWishlist } from '../store/slices/wishlistSlice';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const wishlist = useSelector(state => state.wishlist.items);
  const cartItems = useSelector(state => state.cart.items);
  
  const isWishlisted = wishlist.some(item => String(item.id) === String(product.id));
  const cartItem = cartItems.find(item => String(item.id) === String(product.id));

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className="group relative flex flex-col h-full"
    >
      <div className="relative flex flex-col h-full bg-[#0a0f1e] rounded-[40px] border border-white/5 overflow-hidden transition-all duration-300 group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
        
        {/* Image Container */}
        <div className="relative aspect-[4/5] overflow-hidden bg-white/5 animate-pulse-slow">
          <img 
            src={product.image} 
            alt={product.name} 
            loading="lazy"
            onLoad={(e) => e.target.parentElement.classList.remove('animate-pulse-slow')}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
          />
          
          {/* Floating Category */}
          <div className="absolute top-6 left-6 z-20">
            <span className="px-4 py-1.5 bg-black/40 backdrop-blur-md text-blue-400 text-[10px] font-black uppercase tracking-[0.2em] rounded-full border border-white/10">
              {product.category}
            </span>
          </div>

          {/* Quick Actions Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#020617]/80 via-transparent to-transparent opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4 md:p-8">
            <div className="flex items-center space-x-2 md:space-x-3 translate-y-0 lg:translate-y-10 lg:group-hover:translate-y-0 transition-transform duration-500">
              <motion.button 
                whileHover={{ scale: 1.1, backgroundColor: isWishlisted ? '#ef4444' : '#3b82f6' }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); dispatch(toggleWishlist(product)); }}
                className={`p-3 md:p-4 rounded-xl md:rounded-2xl backdrop-blur-xl border border-white/20 transition-all ${isWishlisted ? 'bg-red-500/80 text-white' : 'bg-white/10 text-white'}`}
              >
                <Heart className={`w-4 h-4 md:w-5 md:h-5 ${isWishlisted ? 'fill-white' : ''}`} />
              </motion.button>
              
              <Link to={`/product/${product.id}`} className="flex-1" onClick={(e) => e.stopPropagation()}>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3 md:py-4 bg-white text-[#020617] rounded-xl md:rounded-2xl font-black text-xs md:text-sm flex items-center justify-center space-x-2 shadow-2xl"
                >
                  <Eye className="w-4 h-4 md:w-5 md:h-5" />
                  <span>Ko'rish</span>
                </motion.button>
              </Link>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="p-5 md:p-8 flex flex-col flex-1 relative">
          <div className="flex items-center justify-between mb-3 md:mb-4">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-2.5 h-2.5 md:w-3 md:h-3 ${i < 4 ? 'fill-yellow-500 text-yellow-500' : 'fill-gray-600 text-gray-600'}`} />
              ))}
            </div>
            <span className="text-[9px] md:text-[10px] font-bold text-gray-500 uppercase tracking-widest">Yangi</span>
          </div>
          
          <h3 className="text-white font-black text-lg md:text-xl mb-2 md:mb-3 line-clamp-1 group-hover:text-blue-400 transition-colors">
            {product.name}
          </h3>
          
          <p className="text-gray-400 text-xs md:text-sm line-clamp-2 mb-4 md:mb-6 flex-1 font-medium leading-relaxed">
            {product.description}
          </p>

          <div className="flex items-center justify-between pt-4 md:pt-6 border-t border-white/5">
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-black text-white">
                ${product.discountPrice ? product.discountPrice.toFixed(2) : product.price.toFixed(2)}
              </span>
              {product.discountPrice && (
                <span className="text-[10px] text-gray-500 line-through font-bold">
                  ${product.price.toFixed(2)}
                </span>
              )}
            </div>
            
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => dispatch(addToCart(product))}
              className="relative w-12 h-12 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/30 transition-all group"
            >
              <ShoppingCart className="w-6 h-6" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
