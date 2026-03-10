import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, ShoppingCart } from 'lucide-react';

const BestSelling = () => {
    const carouselRef = useRef(null);

    const products = [
        { id: 1, name: 'MacBook Pro M3 Max 16-inch', price: '2499', rating: 5, reviews: '2.1k', image: '/laptop.png', category: 'Apple' },
        { id: 2, name: 'Sony Bravia XR OLED 65"', price: '1899', rating: 4.9, reviews: '1.2k', image: '/speaker.png', category: 'Sony' },
        { id: 3, name: 'Meta Quest 3 512GB VR Headset', price: '649', rating: 4.8, reviews: '3.4k', image: '/smartphone.png', category: 'Meta' },
        { id: 4, name: 'Galaxy Book3 Ultra 16-inch', price: '2199', rating: 4.9, reviews: '820', image: '/laptop.png', category: 'Samsung' },
        { id: 5, name: 'DJI Mini 4 Pro Fly More Combo', price: '1099', rating: 4.8, reviews: '450', image: '/smart-watch.png', category: 'DJI' },
        { id: 6, name: 'Apple Watch Ultra 2 Titanium', price: '799', rating: 5, reviews: '1.5k', image: '/smart-watch.png', category: 'Apple' },
    ];

    const scroll = (direction) => {
        if (carouselRef.current) {
            const scrollAmount = carouselRef.current.clientWidth / 2;
            carouselRef.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
        }
    };

    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between mb-16 px-4">
                    <div>
                        <div className="flex items-center gap-2 text-teal-600 font-bold text-sm uppercase tracking-widest mb-2">
                            <span className="w-10 h-0.5 bg-teal-600 inline-block"></span>
                            Market Leaders
                        </div>
                        <h2 className="text-4xl font-black text-slate-900">Best Selling Products</h2>
                    </div>

                    <div className="flex gap-4">
                        <button
                            onClick={() => scroll('left')}
                            className="p-4 rounded-2xl bg-slate-100 text-slate-800 hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                            onClick={() => scroll('right')}
                            className="p-4 rounded-2xl bg-slate-100 text-slate-800 hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                <div
                    ref={carouselRef}
                    className="flex gap-8 overflow-x-auto pb-12 px-4 no-scrollbar"
                    style={{ scrollBehavior: 'smooth' }}
                >
                    {products.map((product) => (
                        <motion.div
                            key={product.id}
                            whileHover={{ y: -8 }}
                            className="flex-shrink-0 w-[300px] bg-slate-50 rounded-[35px] overflow-hidden group hover:bg-white hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 border border-transparent hover:border-blue-100"
                        >
                            <div className="relative h-[200px] p-6">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute top-6 left-6 flex items-center gap-1.5 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm border border-white/50">
                                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                    <span className="text-xs font-bold text-slate-800">{product.rating}</span>
                                </div>
                            </div>

                            <div className="p-8 pt-2">
                                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">{product.category}</p>
                                <h3 className="text-base font-bold text-slate-900 mb-6 line-clamp-2 min-h-[48px]">{product.name}</h3>

                                <div className="flex items-center justify-between">
                                    <span className="text-2xl font-black text-blue-600">${product.price}</span>
                                    <button className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-2xl text-xs font-bold hover:bg-blue-600 transition-colors">
                                        <ShoppingCart className="w-4 h-4" />
                                        Add
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BestSelling;
