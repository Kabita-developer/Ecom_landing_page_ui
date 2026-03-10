import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, Clock, Zap } from 'lucide-react';

const DealOfTheDay = () => {
    const [timeLeft, setTimeLeft] = useState({
        hours: 24,
        minutes: 0,
        seconds: 0
    });

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                let { hours, minutes, seconds } = prev;
                if (seconds > 0) seconds--;
                else if (minutes > 0) {
                    minutes--;
                    seconds = 59;
                } else if (hours > 0) {
                    hours--;
                    minutes = 59;
                    seconds = 59;
                }
                return { hours, minutes, seconds };
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const progress = ((timeLeft.hours * 3600 + timeLeft.minutes * 60 + timeLeft.seconds) / (24 * 3600)) * 100;

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="bg-slate-900 rounded-[60px] p-12 md:p-20 relative overflow-hidden shadow-2xl shadow-slate-200 group">
                    {/* Background Decorative */}
                    <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-colors" />
                    <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-teal-500/10 rounded-full blur-3xl group-hover:bg-teal-500/20 transition-colors" />

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
                        {/* Left Content */}
                        <div className="text-white">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                className="flex items-center gap-2 bg-blue-600 w-fit px-5 py-2 rounded-full font-black text-xs uppercase tracking-widest mb-8 animate-pulse"
                            >
                                <Zap className="w-4 h-4 fill-white" />
                                Flash Sale - 24 Hours Only
                            </motion.div>

                            <h2 className="text-5xl lg:text-7xl font-black mb-8 leading-tight">
                                Deal <span className="text-blue-500">of the</span> Day
                            </h2>

                            <p className="text-xl text-slate-400 mb-12 max-w-lg leading-relaxed">
                                Unlock exclusive savings on our top-tier devices. These offers vanish in just a few hours. Grab yours before they are gone!
                            </p>

                            {/* Countdown */}
                            <div className="flex gap-6 mb-12">
                                {[
                                    { label: 'Hours', value: timeLeft.hours.toString().padStart(2, '0') },
                                    { label: 'Mins', value: timeLeft.minutes.toString().padStart(2, '0') },
                                    { label: 'Secs', value: timeLeft.seconds.toString().padStart(2, '0') }
                                ].map((item, idx) => (
                                    <div key={idx} className="flex flex-col items-center">
                                        <div className="w-20 h-24 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center text-4xl font-black mb-2 border border-white/10 shadow-lg">
                                            {item.value}
                                        </div>
                                        <span className="text-[10px] uppercase font-black tracking-widest text-blue-500">{item.label}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Progress Bar */}
                            <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden mb-12 group/progress">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${100 - progress}%` }}
                                    className="h-full bg-gradient-to-r from-blue-500 to-teal-400 relative"
                                >
                                    <div className="absolute right-0 top-0 bottom-0 w-4 shadow-[0_0_20px_#3b82f6] bg-white animate-pulse" />
                                </motion.div>
                            </div>
                        </div>

                        {/* Product Side */}
                        <motion.div
                            whileHover={{ rotate: -2, scale: 1.05 }}
                            className="bg-white/10 backdrop-blur-xl rounded-[45px] p-8 md:p-12 border border-white/10 shadow-2xl group/card relative"
                        >
                            <div className="relative z-10">
                                <div className="flex items-start justify-between mb-8">
                                    <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center">
                                        <img src="/smartphone.png" alt="Pro Max" className="w-full h-full object-contain filter group-hover/card:scale-125 transition-transform duration-700" />
                                    </div>
                                    <div className="bg-red-500 px-4 py-2 rounded-2xl text-white font-black text-sm shadow-xl shadow-red-500/30">
                                        Save $250
                                    </div>
                                </div>

                                <h3 className="text-3xl font-black text-white mb-4 line-clamp-1">Galaxy Book3 Ultra Edition</h3>

                                <div className="flex items-center gap-2 mb-8 text-slate-400 font-bold">
                                    <div className="flex gap-1 text-yellow-400">
                                        <Star className="w-4 h-4 fill-yellow-400" />
                                        <Star className="w-4 h-4 fill-yellow-400" />
                                        <Star className="w-4 h-4 fill-yellow-400" />
                                        <Star className="w-4 h-4 fill-yellow-400" />
                                        <Star className="w-4 h-4 fill-slate-700 text-slate-700" />
                                    </div>
                                    <span>(129 Reviews)</span>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div className="flex flex-col">
                                        <span className="text-slate-500 line-through font-bold leading-none">$1499.00</span>
                                        <span className="text-4xl font-black text-blue-500 leading-none mt-2">$1249.00</span>
                                    </div>
                                    <button className="bg-blue-600 text-white p-5 rounded-3xl shadow-xl shadow-blue-500/40 hover:bg-white hover:text-blue-600 transition-all group/btn">
                                        <ShoppingCart className="w-7 h-7 group-hover/btn:scale-110 transition-transform" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DealOfTheDay;
