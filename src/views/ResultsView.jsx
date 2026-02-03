import React from 'react';
import { useGame } from '../context/GameContext';
import Button from '../components/Button';
import { motion } from 'framer-motion';

const ResultsView = () => {
    const { imposterIds, players, secretWord, category, playAgain } = useGame();

    const imposters = players.filter(p => imposterIds.includes(p.id));

    return (
        <div className="w-full h-full flex flex-col items-center justify-center text-center gap-6">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white/5 p-8 rounded-3xl border border-white/10 w-full"
            >
                <p className="text-gray-400 uppercase tracking-widest text-xs mb-4">The Imposters were</p>

                <div className="flex flex-wrap justify-center gap-4 mb-6">
                    {imposters.map(imp => (
                        <div key={imp.id} className="flex flex-col items-center">
                            <span className="text-4xl shadow-neon-green drop-shadow-lg">{imp.avatar}</span>
                            <span className="text-xl font-bold text-neon-green mt-2">{imp.name}</span>
                        </div>
                    ))}
                </div>

                <div className="border-t border-white/10 pt-6">
                    <p className="text-gray-400 uppercase tracking-widest text-xs mb-2">Secret Word</p>
                    <h2 className="text-3xl font-black text-white">{secretWord}</h2>
                    <p className="text-xs text-gray-500 mt-1">Category: {category}</p>
                </div>
            </motion.div>

            <Button onClick={playAgain} className="w-full shadow-neon-blue/20">
                Play Again
            </Button>
        </div>
    );
};

export default ResultsView;
