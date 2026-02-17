import React from 'react';
import { motion } from 'framer-motion';
import { Target, Trophy, Users, Car } from 'lucide-react';

const games = [
    {
        title: 'PUBG Mobile',
        role: 'Sniper / IGL',
        rank: 'Conqueror',
        stats: 'K/D: 4.5',
        icon: <Target className="w-10 h-10 text-yellow-500" />,
        color: 'border-yellow-500/50 hover:shadow-[0_0_30px_rgba(234,179,8,0.4)]',
        bg: 'bg-gradient-to-br from-yellow-900/20 to-black'
    },
    {
        title: 'Free Fire',
        role: 'Rusher',
        rank: 'Grandmaster',
        stats: 'Headshot: 65%',
        icon: <Trophy className="w-10 h-10 text-orange-500" />,
        color: 'border-orange-500/50 hover:shadow-[0_0_30px_rgba(249,115,22,0.4)]',
        bg: 'bg-gradient-to-br from-orange-900/20 to-black'
    },
    {
        title: 'GTA V',
        role: 'Driver / Heist Leader',
        rank: 'Level 500+',
        stats: '$100M+ Assets',
        icon: <Car className="w-10 h-10 text-green-500" />,
        color: 'border-green-500/50 hover:shadow-[0_0_30px_rgba(34,197,94,0.4)]',
        bg: 'bg-gradient-to-br from-green-900/20 to-black'
    },
    {
        title: 'Among Us',
        role: 'Master Manipulator',
        rank: 'Impostor God',
        stats: 'Win Rate: 80%',
        icon: <Users className="w-10 h-10 text-red-500" />,
        color: 'border-red-500/50 hover:shadow-[0_0_30px_rgba(239,68,68,0.4)]',
        bg: 'bg-gradient-to-br from-red-900/20 to-black'
    }
];

export const Games = () => {
    return (
        <div id="games" className="min-h-screen bg-dark-bg py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-neon-purple/10 rounded-full blur-[100px]"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-neon-green/10 rounded-full blur-[100px]"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-game font-bold text-white mb-4 tracking-wider">
                        Games Stats
                    </h2>
                    <div className="h-1 w-24 bg-neon-purple mx-auto rounded-full"></div>
                    <p className="font-code text-gray-400 mt-4 max-w-2xl mx-auto">
                        Stats from the virtual battlegrounds. Domination across all servers.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {games.map((game, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ scale: 1.02 }}
                            className={`relative p-6 rounded-xl border ${game.color} ${game.bg} backdrop-blur-sm transition-all duration-300 group overflow-hidden`}
                        >
                            {/* Scanline Effect */}
                            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[size:100%_4px] opacity-10 pointer-events-none"></div>

                            <div className="flex items-start justify-between relative z-10">
                                <div>
                                    <h3 className="text-2xl font-game font-bold text-white mb-1 group-hover:text-neon-green transition-colors">
                                        {game.title}
                                    </h3>
                                    <p className="text-neon-purple font-code text-sm mb-4">{game.role}</p>

                                    <div className="space-y-2">
                                        <div className="flex items-center text-gray-300 font-game text-sm">
                                            <span className="w-2 h-2 bg-gray-500 rounded-full mr-2"></span>
                                            Rank: <span className="text-white ml-2">{game.rank}</span>
                                        </div>
                                        <div className="flex items-center text-gray-300 font-game text-sm">
                                            <span className="w-2 h-2 bg-gray-500 rounded-full mr-2"></span>
                                            Stats: <span className="text-white ml-2">{game.stats}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-4 bg-black/50 rounded-lg border border-gray-700 group-hover:border-white/50 transition-colors">
                                    {game.icon}
                                </div>
                            </div>

                            {/* Decorative Corner */}
                            <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-white/20 group-hover:border-neon-green transition-colors"></div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};
