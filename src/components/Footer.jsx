import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Youtube, Send, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-white pt-24 pb-12 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px] -z-1" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-teal-500/5 rounded-full blur-[80px] -z-1" />

            <div className="container mx-auto px-4">
                {/* Newsletter Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24 pb-20 border-b border-white/5">
                    <div>
                        <h3 className="text-4xl font-black mb-4">Stay in the Loop</h3>
                        <p className="text-slate-400 font-medium">Subscribe to receive updates, access to exclusive deals, and more.</p>
                    </div>
                    <div className="flex w-full">
                        <div className="relative flex-1 group">
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                className="w-full bg-white/5 hover:bg-white/10 focus:bg-white text-slate-900 border-none rounded-2xl py-5 px-8 transition-all outline-none pr-32"
                            />
                            <button className="absolute right-2 top-1.5 bottom-1.5 bg-blue-600 px-8 rounded-xl font-black text-sm hover:bg-blue-700 transition-colors">
                                Join Now
                            </button>
                        </div>
                    </div>
                </div>

                {/* Footer Links */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20 text-slate-400">
                    {/* About Column */}
                    <div>
                        <div className="flex items-center gap-2 mb-8">
                            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black shadow-lg shadow-blue-500/30">
                                E
                            </div>
                            <span className="text-2xl font-black text-white">ElectShop</span>
                        </div>
                        <p className="mb-8 leading-relaxed">
                            The world's leading premium electronics retailer. We provide cutting-edge technology to your doorstep with unmatched quality and service.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Twitter, Instagram, Youtube].map((Icon, idx) => (
                                <motion.button
                                    key={idx}
                                    whileHover={{ y: -5, scale: 1.1 }}
                                    className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all border border-white/5 group"
                                >
                                    <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                </motion.button>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links Column */}
                    <div>
                        <h4 className="text-white font-black uppercase tracking-widest text-sm mb-8">Company</h4>
                        <ul className="space-y-4">
                            {['About Us', 'Careers', 'Affiliates', 'Contact Us'].map((link) => (
                                <li key={link}>
                                    <a href="#" className="hover:text-blue-500 hover:translate-x-2 inline-block transition-all font-semibold">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Customer Service Column */}
                    <div>
                        <h4 className="text-white font-black uppercase tracking-widest text-sm mb-8">Service</h4>
                        <ul className="space-y-4">
                            {['Shipping Policy', 'Returns & Refunds', 'Privacy Policy', 'Cookie Policy'].map((link) => (
                                <li>
                                    <a href="#" className="hover:text-blue-500 hover:translate-x-2 inline-block transition-all font-semibold">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info Column */}
                    <div>
                        <h4 className="text-white font-black uppercase tracking-widest text-sm mb-8">Contact</h4>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-white/10 rounded-2xl text-blue-500">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <span>1234 Silicon Valley, Suite 100,<br />Tech City, CA 94025</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-white/10 rounded-2xl text-teal-500">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <span>+1 (234) 567 8900</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-white/10 rounded-2xl text-blue-500">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <span>support@electshop.com</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-sm text-slate-500 font-bold">
                    <p>© 2024 ElectShop. All rights reserved.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>

                {/* Developer Credit */}
                <div className="mt-8 pt-6 border-t border-white/5 text-center">
                    <p className="text-xs text-slate-600 tracking-widest font-semibold uppercase">
                        Developed by{' '}
                        <span className="text-blue-500/70 hover:text-blue-400 transition-colors cursor-default">
                            Cricocode Technologies Pvt Ltd
                        </span>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
