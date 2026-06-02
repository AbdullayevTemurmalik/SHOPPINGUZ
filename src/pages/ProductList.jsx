import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setSelectedCategory } from '../store/slices/productSlice';
import ProductCard from '../components/ProductCard';
import SEO from '../components/SEO';
import { motion } from 'framer-motion';
import { Filter, SlidersHorizontal, Search } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const ProductList = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const { filteredItems, selectedCategory, items, searchTerm } = useSelector(state => state.products);

  useEffect(() => {
    // If we came from Home page category click
    if (location.state && location.state.category) {
      dispatch(setSelectedCategory(location.state.category));
    } else if (!selectedCategory) {
      dispatch(setSelectedCategory('All'));
    }
  }, [location.state, dispatch]);
  
  const categories = ['All', ...new Set(items.map(p => p.category))];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-[#020617] min-h-screen pt-32 md:pt-40 pb-20"
    >
      <SEO 
        title={selectedCategory === 'All' ? "Barcha mahsulotlar" : `${selectedCategory} to'plami`}
        description={`ShoppingUz'da eng sara ${selectedCategory === 'All' ? 'mahsulotlar' : selectedCategory} to'plami. Sifatli va hamyonbop narxlarda xarid qiling.`}
        keywords={`shoppinguz, ${selectedCategory}, onlayn xarid, o'zbekiston shop`}
      />
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 md:gap-12 mb-12 md:mb-20">
          <div>
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-black text-white tracking-tighter mb-4">GALLERY.</h1>
            <p className="text-gray-500 text-lg md:text-xl max-w-lg font-medium leading-relaxed">Bizning barcha eksklyuziv mahsulotlarimiz jamlangan katalog.</p>
          </div>
          
          <div className="w-full lg:w-auto overflow-x-auto pb-4 lg:pb-0 scrollbar-hide">
            <div className="flex items-center space-x-2 bg-white/5 border border-white/10 p-1.5 md:p-2 rounded-[20px] md:rounded-[24px] backdrop-blur-xl min-w-max">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => dispatch(setSelectedCategory(cat))}
                  className={`px-4 md:px-6 py-2.5 md:py-3 rounded-[16px] md:rounded-[18px] text-[10px] md:text-xs font-black tracking-widest uppercase transition-all ${
                    selectedCategory === cat 
                      ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/20' 
                      : 'text-gray-500 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {cat === 'All' ? 'Barchasi' : cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {searchTerm && (
          <div className="mb-8 md:mb-12 flex flex-wrap items-center gap-4 text-xl md:text-2xl font-bold text-gray-400">
            <span>Natijalar:</span>
            <span className="text-white">"{searchTerm}"</span>
            <span className="text-xs md:text-sm font-medium px-4 py-1 bg-white/5 rounded-full">{filteredItems.length} ta mahsulot</span>
          </div>
        )}

        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-12">
            {filteredItems.map((product, i) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 md:py-40">
            <div className="inline-flex p-8 md:p-12 bg-white/5 rounded-[40px] md:rounded-[50px] mb-6 md:mb-8 border border-white/10">
              <Search className="w-12 h-12 md:w-20 md:h-20 text-gray-800" />
            </div>
            <h3 className="text-3xl md:text-4xl font-black text-white mb-4">Mahsulot Topilmadi</h3>
            <p className="text-gray-500 text-base md:text-lg">Boshqa so'z bilan qidirib ko'ring yoki filtrni tozalang.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ProductList;
