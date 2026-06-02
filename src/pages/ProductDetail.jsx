import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../store/slices/cartSlice';
import { toggleWishlist } from '../store/slices/wishlistSlice';
import SEO from '../components/SEO';
import { motion } from 'framer-motion';
import { Star, ShoppingCart, Heart, ShieldCheck, Truck, RotateCcw, ChevronLeft, Share2 } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const product = useSelector(state => state.products.items.find(p => p.id === parseInt(id)));
  const wishlist = useSelector(state => state.wishlist.items);
  const isWishlisted = wishlist.some(item => item.id === product?.id);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#020617] text-white">
        <h2 className="text-3xl font-bold">Mahsulot topilmadi</h2>
        <button onClick={() => navigate('/products')} className="mt-4 text-blue-500 hover:underline">Orqaga qaytish</button>
      </div>
    );
  }

  const productSchema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": product.name,
    "image": [product.image],
    "description": product.description,
    "sku": `SKU-${product.id}`,
    "brand": {
      "@type": "Brand",
      "name": product.brand || "ShoppingUz"
    },
    "offers": {
      "@type": "Offer",
      "url": `https://shoppinguz.vercel.app/product/${product.id}`,
      "priceCurrency": "USD",
      "price": product.price,
      "availability": "https://schema.org/InStock"
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-[#020617] min-h-screen pt-40 pb-20 px-8"
    >
      <SEO 
        title={product.name}
        description={product.description}
        image={product.image}
        url={`https://shoppinguz.vercel.app/product/${product.id}`}
        type="product"
        schemaData={productSchema}
      />
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row gap-20">
          
          {/* Left: Image Section */}
          <div className="flex-1 space-y-8">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative aspect-square rounded-[60px] overflow-hidden border border-white/10 group bg-white/5 animate-pulse-slow"
            >
              <img 
                src={product.image} 
                alt={product.name} 
                loading="lazy"
                onLoad={(e) => e.target.parentElement.classList.remove('animate-pulse-slow')}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
              />
              <div className="absolute top-10 right-10 flex flex-col space-y-4">
                <motion.button 
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => dispatch(toggleWishlist(product))}
                  className={`w-16 h-16 rounded-3xl flex items-center justify-center backdrop-blur-2xl border border-white/20 transition-all ${isWishlisted ? 'bg-red-500 text-white shadow-xl shadow-red-500/30' : 'bg-white/10 text-white hover:bg-white/20'}`}
                >
                  <Heart className={`w-6 h-6 ${isWishlisted ? 'fill-white' : ''}`} />
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.1 }}
                  className="w-16 h-16 rounded-3xl bg-white/10 text-white flex items-center justify-center backdrop-blur-2xl border border-white/20 hover:bg-white/20"
                >
                  <Share2 className="w-6 h-6" />
                </motion.button>
              </div>
            </motion.div>
          </div>

          {/* Right: Info Section */}
          <div className="flex-1 flex flex-col justify-center">
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center space-x-4 mb-8">
                <span className="px-6 py-2 bg-blue-600/10 text-blue-500 text-xs font-black rounded-full uppercase tracking-widest border border-blue-600/20">
                  {product.category}
                </span>
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                  ))}
                  <span className="text-sm font-bold text-gray-500 ml-4">(250+ Sharhlar)</span>
                </div>
              </div>

              <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter leading-tight">
                {product.name}
              </h1>

              <div className="flex items-baseline space-x-6 mb-12">
                <span className="text-6xl font-black text-blue-600">
                  ${product.discountPrice ? product.discountPrice.toFixed(2) : product.price.toFixed(2)}
                </span>
                {product.discountPrice && (
                  <span className="text-2xl text-gray-700 line-through font-bold">
                    ${product.price.toFixed(2)}
                  </span>
                )}
              </div>

              <p className="text-gray-400 text-xl leading-relaxed mb-12 font-medium">
                {product.description} Ushbu mahsulot kelajak texnologiyalari va eng sara materiallar uyg'unligida yaratilgan. Har bir detalga alohida e'tibor berilgan.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
                {[
                  { icon: <Truck />, title: "Tezkor Yetkazish" },
                  { icon: <ShieldCheck />, title: "Premium Sifat" },
                  { icon: <RotateCcw />, title: "Oson Qaytarish" },
                ].map((item, i) => (
                  <div key={i} className="p-6 rounded-[32px] bg-white/[0.03] border border-white/5 flex flex-col items-center text-center group hover:bg-white/[0.06] transition-all">
                    <div className="text-blue-500 mb-3 group-hover:scale-110 transition-transform">{item.icon}</div>
                    <span className="text-[10px] font-black text-white uppercase tracking-widest">{item.title}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-6">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => dispatch(addToCart(product))}
                  className="flex-1 py-6 bg-blue-600 hover:bg-blue-500 text-white rounded-[24px] font-black text-xl shadow-2xl shadow-blue-600/30 flex items-center justify-center space-x-4 transition-all"
                >
                  <ShoppingCart className="w-6 h-6" />
                  <span>Savatga Qo'shish</span>
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  className="px-10 py-6 bg-white text-[#020617] rounded-[24px] font-black text-xl hover:bg-gray-200 transition-all"
                >
                  Hoziroq Sotib Olish
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductDetail;
