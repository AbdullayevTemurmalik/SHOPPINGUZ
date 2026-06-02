import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, X, Plus, Minus, Trash2, CreditCard, AlertTriangle } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity } from '../store/slices/cartSlice';

const Cart = ({ isOpen, onClose }) => {
  const [deleteConfirm, setDeleteConfirm] = React.useState(null);
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleDeleteClick = (id) => {
    setDeleteConfirm(id);
  };

  const confirmDelete = () => {
    if (deleteConfirm) {
      dispatch(removeFromCart(deleteConfirm));
      setDeleteConfirm(null);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] overflow-hidden">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
            onClick={onClose}
          />
          
          {/* Delete Confirmation Modal */}
          <AnimatePresence>
            {deleteConfirm && (
              <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 20 }}
                  className="bg-[#0a0f1e] border border-white/10 p-8 rounded-[32px] max-w-sm w-full shadow-2xl shadow-black/50"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mb-6">
                      <AlertTriangle className="w-8 h-8 text-red-500" />
                    </div>
                    <h3 className="text-xl font-black text-white mb-2">O'chirishni tasdiqlaysizmi?</h3>
                    <p className="text-gray-400 mb-8 font-medium">Ushbu mahsulot savatdan butunlay olib tashlanadi.</p>
                    <div className="flex w-full gap-3">
                      <button 
                        onClick={() => setDeleteConfirm(null)}
                        className="flex-1 py-4 bg-white/5 hover:bg-white/10 text-white rounded-2xl font-bold transition-all"
                      >
                        Bekor qilish
                      </button>
                      <button 
                        onClick={confirmDelete}
                        className="flex-1 py-4 bg-red-600 hover:bg-red-500 text-white rounded-2xl font-bold transition-all shadow-lg shadow-red-600/20"
                      >
                        O'chirish
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          <div className="absolute inset-y-0 right-0 max-w-full flex">
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-screen max-w-md bg-[#020617] border-l border-white/10 shadow-2xl flex flex-col"
            >
              <div className="px-6 py-6 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
                    <ShoppingCart className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Savatingiz</h2>
                    <p className="text-sm text-gray-400">{cartItems.length} mahsulot</p>
                  </div>
                </div>
                <button 
                  onClick={onClose} 
                  className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-all"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6 scrollbar-hide">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center">
                      <ShoppingCart className="w-12 h-12 text-gray-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">Savatingiz bo'sh</h3>
                      <p className="text-gray-400 mt-2">Hali hech narsa qo'shmadingiz</p>
                    </div>
                    <button 
                      onClick={onClose} 
                      className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
                    >
                      Xaridni boshlash
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {cartItems.map((item) => (
                      <motion.div 
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        key={item.id} 
                        className="flex items-center space-x-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all group"
                      >
                        <div className="relative w-20 h-20 overflow-hidden rounded-xl border border-white/10">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-white truncate">{item.name}</h3>
                          <p className="text-blue-400 font-bold mt-1">${item.price.toFixed(2)}</p>
                          <div className="flex items-center space-x-3 mt-3">
                            <div className="flex items-center bg-[#020617] rounded-lg border border-white/10 p-1">
                              <button 
                                onClick={() => dispatch(updateQuantity({ id: item.id, quantity: Math.max(1, item.quantity - 1) }))}
                                className="p-1 text-gray-400 hover:text-white transition-colors"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <span className="w-8 text-center text-sm font-bold text-white">{item.quantity}</span>
                              <button 
                                onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                                className="p-1 text-gray-400 hover:text-white transition-colors"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                        <button 
                          onClick={() => handleDeleteClick(item.id)}
                          className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {cartItems.length > 0 && (
                <div className="px-6 py-8 border-t border-white/10 bg-white/[0.02]">
                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between text-gray-400">
                      <span>Oraliq jami:</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-400">
                      <span>Yetkazib berish:</span>
                      <span className="text-green-400">Bepul</span>
                    </div>
                    <div className="flex justify-between text-xl font-black text-white pt-4 border-t border-white/5">
                      <span>Jami:</span>
                      <span className="text-blue-400">${total.toFixed(2)}</span>
                    </div>
                  </div>
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-blue-600/20 transition-all transform hover:scale-[1.02] active:scale-95 flex items-center justify-center space-x-3">
                    <CreditCard className="w-6 h-6" />
                    <span>To'lovni amalga oshirish</span>
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Cart;
