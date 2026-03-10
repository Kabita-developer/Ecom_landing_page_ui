import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Disc as DiscountIcon } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative min-h-screen pt-32 pb-20 overflow-hidden bg-gradient-to-br from-slate-50 to-blue-50/50">
            {/* Background Decorative Shapes */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-blue-100/50 rounded-full blur-3xl opacity-30 animate-pulse" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[600px] h-[600px] bg-teal-100/50 rounded-full blur-3xl opacity-30" />

            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="relative z-10"
                    >
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 font-bold text-sm mb-6 border border-blue-100"
                        >
                            <DiscountIcon className="w-4 h-4" />
                            FLAT 40% DISCOUNT
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-tight mb-6"
                        >
                            Wireless <span className="text-blue-600">Headphones</span> Premium Series
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                            className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed"
                        >
                            Experience sound like never before with our award-winning noise cancellation technology and ultra-premium materials.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                            className="flex items-center gap-4 text-slate-900 font-bold text-3xl mb-10"
                        >
                            <span className="text-slate-400 line-through text-xl">$199.99</span>
                            <span className="text-blue-600">$120.36</span>
                            <div className="flex items-center gap-1 ml-4 bg-yellow-400/10 px-3 py-1 rounded-lg">
                                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                <span className="text-sm font-semibold text-yellow-700">4.9 (12.4k reviews)</span>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ delay: 1, duration: 0.2 }}
                        >
                            <button className="btn-premium flex items-center gap-2 text-lg px-10 py-4 shadow-xl shadow-blue-500/30 group">
                                Shop Now
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </motion.div>

                        {/* Floating Badges */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            className="absolute -left-12 bottom-12 hidden xl:flex items-center gap-3 bg-white p-4 rounded-2xl shadow-xl border border-slate-100"
                        >
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                <Star className="w-5 h-5 text-blue-600 fill-blue-600" />
                            </div>
                            <div>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Top Rated</p>
                                <p className="text-sm font-bold text-slate-900">Electronics 2024</p>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Product Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="relative"
                    >
                        {/* Main Image Container */}
                        <div className="relative z-10 w-full aspect-square max-w-[550px] mx-auto group">
                            <motion.div
                                animate={{ y: [0, -20, 0] }}
                                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                                className="w-full h-full glassmorphism p-4 rounded-[40px] premium-shadow border-2 border-white/50 overflow-hidden"
                            >
                                <img
                                    src="/hero-headphones.png"
                                    alt="Premium Wireless Headphones"
                                    className="w-full h-full object-cover rounded-[30px] transition-transform duration-700 group-hover:scale-110"
                                />

                                {/* Floating Tags */}
                                <div className="absolute bottom-10 left-10 right-10 flex justify-between items-center gap-4">
                                    <div className="glassmorphism bg-white/40 border-white/60 p-3 rounded-2xl flex flex-col backdrop-blur-xl">
                                        <span className="text-[10px] font-bold text-blue-700 tracking-tighter uppercase">Battery</span>
                                        <span className="text-lg font-black text-slate-900 leading-none">48 Hours</span>
                                    </div>
                                    <div className="glassmorphism bg-white/40 border-white/60 p-3 rounded-2xl flex flex-col backdrop-blur-xl">
                                        <span className="text-[10px] font-bold text-teal-700 tracking-tighter uppercase">Audio</span>
                                        <span className="text-lg font-black text-slate-900 leading-none">Hi-Res Lossless</span>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Background Glow */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-400/20 rounded-full blur-[100px] -z-10 group-hover:bg-blue-400/30 transition-colors" />
                        </div>

                        {/* Small decorative product */}
                        <motion.div
                            animate={{ y: [0, 15, 0], rotate: [0, 5, 0] }}
                            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                            className="absolute -right-8 top-12 z-20 glassmorphism p-3 rounded-2xl shadow-lg border-white/30 hidden md:block"
                        >
                            <div className="w-16 h-16 bg-gradient-to-br from-teal-400/20 to-blue-400/20 rounded-xl flex items-center justify-center">
                                <DiscountIcon className="w-8 h-8 text-teal-600" />
                            </div>
                            <div className="mt-2 text-center">
                                <p className="text-[9px] font-bold text-slate-500 uppercase">Save</p>
                                <p className="text-sm font-black text-teal-600 leading-none">$79</p>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
