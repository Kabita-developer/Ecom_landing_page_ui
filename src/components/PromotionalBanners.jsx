import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const PromotionalBanners = () => {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Banner 1 - Smartphone */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        whileHover={{ y: -5 }}
                        className="group relative h-[320px] rounded-[40px] overflow-hidden bg-gradient-to-br from-blue-700 to-indigo-900 p-12 flex items-center shadow-2xl shadow-blue-200 cursor-pointer"
                    >
                        <div className="relative z-10 w-1/2">
                            <span className="text-white/60 font-black text-xs uppercase tracking-widest mb-4 block">
                                Limited Edition
                            </span>
                            <h3 className="text-3xl font-extrabold text-white mb-6 leading-tight">
                                New <span className="text-teal-400">Galaxy S24</span> Ultra
                            </h3>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-white text-slate-900 px-8 py-3 rounded-full font-black text-sm flex items-center gap-2 group-hover:bg-teal-400 transition-colors"
                            >
                                Shop Now <ArrowRight className="w-4 h-4" />
                            </motion.button>
                        </div>

                        <motion.div
                            whileHover={{ scale: 1.08, rotate: 3 }}
                            transition={{ duration: 0.6 }}
                            className="absolute right-[-5%] top-[-5%] w-[60%] h-[110%] z-0 pointer-events-none"
                        >
                            <img
                                src="/smartphone.png"
                                alt="Smartphone"
                                className="w-full h-full object-contain filter drop-shadow-2xl"
                            />
                        </motion.div>

                        {/* glow */}
                        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent z-0" />
                    </motion.div>

                    {/* Banner 2 - Headphones */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15 }}
                        whileHover={{ y: -5 }}
                        className="group relative h-[320px] rounded-[40px] overflow-hidden bg-gradient-to-br from-teal-600 to-blue-800 p-12 flex items-center shadow-2xl shadow-teal-100 cursor-pointer"
                    >
                        <div className="relative z-10 w-1/2">
                            <span className="text-white/60 font-black text-xs uppercase tracking-widest mb-4 block">
                                New Arrival
                            </span>
                            <h3 className="text-3xl font-extrabold text-white mb-6 leading-tight">
                                Music <span className="text-blue-300">Redefined</span>. Premium Audio
                            </h3>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-white text-slate-900 px-8 py-3 rounded-full font-black text-sm flex items-center gap-2 group-hover:bg-blue-400 transition-colors"
                            >
                                Explore Deals <ArrowRight className="w-4 h-4" />
                            </motion.button>
                        </div>

                        <motion.div
                            whileHover={{ scale: 1.08, rotate: -3 }}
                            transition={{ duration: 0.6 }}
                            className="absolute right-[-10%] bottom-[-15%] w-[70%] h-[120%] z-0 pointer-events-none"
                        >
                            <img
                                src="/hero-headphones.png"
                                alt="Headphones"
                                className="w-full h-full object-contain filter drop-shadow-2xl"
                            />
                        </motion.div>

                        <div className="absolute inset-0 bg-gradient-to-t from-teal-900/50 to-transparent z-0" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default PromotionalBanners;
