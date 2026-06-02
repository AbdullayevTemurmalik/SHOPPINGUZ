import React from 'react';
import Hero from '../components/Hero';
import SEO from '../components/SEO';
import { useSelector } from 'react-redux';
import ProductCard from '../components/ProductCard';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Truck, Globe, Award, Headphones } from 'lucide-react';

// Local category assets
import computer from '../assets/computer.webp';
import coat from '../assets/coat.webp';
import gucci from '../assets/gucci.webp';
import soccer from '../assets/soccer.webp';

const Home = () => {
  const products = useSelector(state => state.products.items).slice(0, 8);

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "ShoppingUz",
    "url": "https://shoppinguz.vercel.app/",
    "logo": "https://shoppinguz.vercel.app/favicon.svg",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+998-90-696-79-99",
      "contactType": "customer service"
    }
  };

  const categories = [
    { title: "Elektronika", name: "Electronics", img: computer, span: "md:col-span-2 md:row-span-1" },
    { title: "Kiyim-kechak", name: "Clothing", img: coat, span: "md:col-span-1 md:row-span-2" },
    { title: "Aksessuarlar", name: "Accessories", img: gucci, span: "md:col-span-1 md:row-span-1" },
    { title: "Poyabzallar", name: "Footwear", img: soccer, span: "md:col-span-1 md:row-span-1" },
  ];

  return (
    <div className="bg-[#020617] min-h-screen text-white">
      <SEO 
        title="Bosh sahifa" 
        description="ShoppingUz - O'zbekistondagi eng yaxshi onlayn do'kon. Sifatli kiyimlar, smartfonlar va aksessuarlar. Eng arzon narxlar!"
        keywords="shoppinguz, shop uz, onlayn do'kon, kiyimlar, telefonlar, o'zbekiston, shopping, dostavka"
        url="https://shoppinguz.vercel.app/"
        schemaData={schemaData}
      />
      <Hero />
      
      {/* Luxury Stats */}
      <div className="border-y border-white/5 bg-white/[0.02] py-12">
        <div className="container mx-auto px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: <Globe />, label: "Global Brandlar", val: "50+" },
            { icon: <Shield />, label: "Xavfsiz Xarid", val: "100%" },
            { icon: <Award />, label: "Sifat Kafolati", val: "Premium" },
            { icon: <Headphones />, label: "24/7 Support", val: "Online" },
          ].map((s, i) => (
            <div key={i} className="flex flex-col items-center text-center space-y-2">
              <div className="text-blue-500 mb-2">{s.icon}</div>
              <span className="text-3xl font-black">{s.val}</span>
              <span className="text-gray-500 text-xs font-bold uppercase tracking-widest">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bento Grid Categories */}
      <section className="container mx-auto py-20 md:py-32">
        <div className="mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-4 leading-tight">Kategoriyalarni <span className="text-blue-500">Kashf Qiling</span></h2>
          <p className="text-gray-400 max-w-xl text-sm md:text-base">Har bir bo'limda faqat eng sara va eksklyuziv mahsulotlar to'plangan.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 md:gap-8 lg:h-[800px]">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -12 }}
              className={`relative rounded-[2.5rem] md:rounded-[3rem] overflow-hidden group cursor-pointer ${cat.span} border border-white/10 shadow-2xl min-h-[350px] md:min-h-0`}
            >
              <img 
                src={cat.img} 
                alt={cat.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
              
              <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/5 backdrop-blur-xl rounded-[2rem] border border-white/10 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-black mb-1">{cat.title}</h3>
                    <Link 
                      to="/products" 
                      state={{ category: cat.name }}
                      className="flex items-center space-x-2 text-blue-400 text-sm font-bold group/link"
                    >
                      <span>To'plamni ko'rish</span>
                      <ArrowRight className="w-4 h-4 group-hover/link:translate-x-2 transition-transform" />
                    </Link>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                    <Zap className="w-6 h-6 text-blue-400" />
                  </div>
                </div>
              </div>

              <div className="absolute top-8 left-8">
                <div className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/10 text-[10px] font-black uppercase tracking-[0.2em]">
                  Trendda
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Grid */}
      <section className="container mx-auto py-20 md:py-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 md:mb-20">
          <div>
            <span className="text-blue-500 font-black tracking-[0.3em] uppercase text-[10px] md:text-xs mb-4 block">Hafta Tanlovi</span>
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-black leading-none">TRENDING <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600">ITEMS.</span></h2>
          </div>
          <Link to="/products" className="w-full sm:w-auto">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 rounded-2xl font-bold flex items-center justify-center space-x-3"
            >
              <span>Barcha Mahsulotlar</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Newsletter - Glassmorphism */}
      <section className="container mx-auto py-20 md:py-32">
        <div className="relative p-8 sm:p-16 md:p-24 lg:p-32 rounded-[40px] md:rounded-[60px] overflow-hidden">
          {/* Static Background for Section */}
          <div className="absolute inset-0 bg-[#0a0f1e] z-0" />
          <div className="absolute -top-1/2 -right-1/4 w-full h-full bg-blue-600/10 blur-[150px] rounded-full" />
          
          <div className="relative z-10 max-w-3xl text-center sm:text-left">
            <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-6 md:mb-8 leading-tight">
              EKSKLYUZIV <br /> HABARLAR.
            </h2>
            <p className="text-gray-400 text-base md:text-xl mb-8 md:mb-12">
              Yangi kolleksiyalar va maxfiy chegirmalar haqida birinchilardan bo'lib biling.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 p-2 bg-white/5 border border-white/10 rounded-[24px] md:rounded-[32px] backdrop-blur-xl">
              <input 
                type="email" 
                placeholder="Email manzilingiz" 
                className="flex-1 px-6 md:px-8 py-3 md:py-4 bg-transparent text-white font-medium focus:outline-none"
              />
              <button className="w-full sm:w-auto px-8 md:px-10 py-4 md:py-5 bg-blue-600 text-white rounded-[18px] md:rounded-[24px] font-black hover:bg-blue-500 transition-all shadow-xl shadow-blue-600/30">
                Obuna Bo'lish
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
