import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setSearchTerm } from '../store/slices/productSlice';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, Search, Menu, X, User, Bell } from 'lucide-react';

const Navbar = ({ onCartClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const cartItems = useSelector(state => state.cart.items);
  const wishlistItems = useSelector(state => state.wishlist.items);
  const searchTerm = useSelector(state => state.products.searchTerm);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchChange = (e) => {
    dispatch(setSearchTerm(e.target.value));
    if (window.location.pathname !== '/products') {
      navigate('/products');
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/products' },
    { name: 'Collections', path: '/products' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${isScrolled ? 'py-4 bg-[#020617]/80 backdrop-blur-2xl border-b border-white/5' : 'py-6 md:py-8 bg-transparent'}`}>
        <div className="container mx-auto flex items-center justify-between">
          
          {/* Left: Logo */}
          <Link to="/" className="flex items-center space-x-2 md:space-x-3 group shrink-0">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-blue-600 rounded-lg md:rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20 group-hover:scale-110 transition-transform duration-500">
              <ShoppingBag className="w-4 h-4 md:w-5 md:h-5 text-white" />
            </div>
            <span className="text-xl md:text-2xl font-black tracking-tighter text-white">SHOPPING<span className="text-blue-500">UZ</span></span>
          </Link>

          {/* Center: Links (Desktop) */}
          <div className="hidden lg:flex items-center space-x-12 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => (
              <Link 
                key={link.name}
                to={link.path} 
                className="text-[11px] font-black tracking-[0.2em] uppercase text-gray-400 hover:text-white transition-colors relative group/nav"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-blue-500 group-hover/nav:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* Right: Actions */}
          <div className="flex items-center space-x-1 md:space-x-4 lg:space-x-6">
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 md:p-3 text-white hover:bg-white/5 rounded-xl md:rounded-2xl transition-all"
            >
              <Search className="w-5 h-5" />
            </button>
            
            <Link to="/wishlist" className="relative p-2 md:p-3 text-white hover:bg-white/5 rounded-xl md:rounded-2xl transition-all">
              <Heart className="w-5 h-5" />
              {wishlistItems.length > 0 && (
                <span className="absolute top-1.5 right-1.5 md:top-2 md:right-2 w-2 h-2 bg-red-500 rounded-full" />
              )}
            </Link>

            <button 
              onClick={onCartClick}
              className="relative p-2 md:p-3 bg-white/5 border border-white/10 text-white rounded-xl md:rounded-2xl hover:bg-white/10 transition-all group"
            >
              <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 md:w-5 md:h-5 bg-blue-600 text-[8px] md:text-[10px] font-black flex items-center justify-center rounded-full shadow-lg">
                  {cartCount}
                </span>
              )}
            </button>
            
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 text-white hover:bg-white/5 rounded-xl transition-all"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-[200] lg:hidden">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            
            {/* Drawer */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-0 right-0 h-full w-[80%] sm:w-[380px] bg-[#0a0f1e] border-l border-white/10 p-10 flex flex-col"
            >
              <div className="flex items-center justify-between mb-16">
                <span className="text-xl font-black tracking-tighter text-white">MENU.</span>
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-3 bg-white/5 rounded-2xl text-gray-400 hover:text-white"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex flex-col space-y-8">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + (i * 0.1) }}
                  >
                    <Link 
                      to={link.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-4xl font-black text-white hover:text-blue-500 transition-colors tracking-tighter"
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="mt-auto">
                <div className="p-8 bg-blue-600/10 border border-blue-600/20 rounded-[32px]">
                  <p className="text-blue-400 text-sm font-bold mb-4 tracking-widest uppercase">Bog'lanish</p>
                  <p className="text-white font-medium mb-1">+998 90 696 79 99</p>
                  <p className="text-gray-500 text-sm">support@shoppinguz.com</p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-0 left-0 w-full h-32 z-[101] bg-[#020617] border-b border-white/10 flex items-center px-8"
          >
            <div className="container mx-auto flex items-center space-x-6">
              <Search className="w-8 h-8 text-blue-500" />
              <input 
                autoFocus
                type="text"
                placeholder="Nima qidiryapsiz?..."
                className="flex-1 bg-transparent text-4xl font-black text-white outline-none placeholder:text-gray-800"
                value={searchTerm}
                onChange={handleSearchChange}
              />
              <button 
                onClick={() => setIsSearchOpen(false)}
                className="p-4 text-gray-500 hover:text-white"
              >
                <X className="w-10 h-10" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
