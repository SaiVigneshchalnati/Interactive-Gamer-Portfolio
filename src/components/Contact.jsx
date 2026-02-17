import React from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Mail, MessageSquare } from 'lucide-react';

export const Contact = () => {
    return (
        <div id="contact" className="min-h-screen bg-black py-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center relative overflow-hidden">
            {/* Background Matrix/Grid Effect */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-20"></div>

            <div className="max-w-5xl w-full relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="bg-dark-bg/80 backdrop-blur-lg rounded-2xl border border-gray-800 p-8 md:p-12 shadow-2xl overflow-hidden"
                >
                    {/* Decorative Top Bar */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-neon-green via-purple-500 to-neon-purple"></div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                        {/* Contact Info */}
                        <div className="space-y-8">
                            <div>
                                <h2 className="text-3xl font-game font-bold text-white mb-2">Connect with me</h2>
                                <p className="text-gray-400 font-code text-sm">Let's collaborate on something amazing!</p>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-start space-x-4 group">
                                    <div className="p-3 bg-gray-800 rounded-lg group-hover:bg-neon-green/10 transition-colors">
                                        <Mail className="w-6 h-6 text-neon-green" />
                                    </div>
                                    <div>
                                        <h4 className="font-game text-white text-lg">Email Protocol</h4>
                                        <p className="font-code text-gray-400 text-sm mt-1">contact@gmail.com</p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4 group">
                                    <div className="p-3 bg-gray-800 rounded-lg group-hover:bg-neon-purple/10 transition-colors">
                                        <MapPin className="w-6 h-6 text-neon-purple" />
                                    </div>
                                    <div>
                                        <h4 className="font-game text-white text-lg">Base Location</h4>
                                        <p className="font-code text-gray-400 text-sm mt-1">East Godavari, Andhra Pradesh, India</p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4 group">
                                    <div className="p-3 bg-gray-800 rounded-lg group-hover:bg-blue-500/10 transition-colors">
                                        <MessageSquare className="w-6 h-6 text-blue-500" />
                                    </div>
                                    <div>
                                        <h4 className="font-game text-white text-lg">Social Media</h4>
                                        <p className="font-code text-gray-400 text-sm mt-1">instagram : @vignesh_r_t_r</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <form className="space-y-6">
                            <div>
                                <label className="block text-xs font-code text-neon-green mb-2 uppercase tracking-wider">
                                    &gt; Input Identity
                                </label>
                                <input
                                    type="text"
                                    className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white font-code focus:outline-none focus:border-neon-green focus:ring-1 focus:ring-neon-green transition-all"
                                    placeholder="Player Name"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-code text-neon-purple mb-2 uppercase tracking-wider">
                                    &gt; Game Protocol
                                </label>
                                <input
                                    type="text"
                                    className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white font-code focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all"
                                    placeholder="Game Played"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-code text-blue-500 mb-2 uppercase tracking-wider">
                                    &gt; Player Tag / UID
                                </label>
                                <input
                                    type="text"
                                    className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white font-code focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                                    placeholder="In-Game User ID"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-code text-neon-green mb-2 uppercase tracking-wider">
                                    &gt; Comms Uplink
                                </label>
                                <input
                                    type="text"
                                    className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white font-code focus:outline-none focus:border-neon-green focus:ring-1 focus:ring-neon-green transition-all"
                                    placeholder="Social Media Link / Handle"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-code text-neon-purple mb-2 uppercase tracking-wider">
                                    &gt; Geo Coordinates
                                </label>
                                <input
                                    type="text"
                                    className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white font-code focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all"
                                    placeholder="City, Country"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-code text-blue-500 mb-2 uppercase tracking-wider">
                                    &gt; Transmission Data
                                </label>
                                <textarea
                                    rows="4"
                                    className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white font-code focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none"
                                    placeholder="Message content..."
                                ></textarea>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full bg-gradient-to-r from-neon-green to-neon-purple text-black font-game font-bold py-4 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center space-x-2"
                            >
                                <span>SEND MESSAGE</span>
                                <Send className="w-4 h-4" />
                            </motion.button>
                        </form>

                    </div>
                </motion.div>
            </div>
        </div>
    );
};
