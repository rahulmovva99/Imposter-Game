import React from 'react';
import { useGame, GAME_STATES } from '../context/GameContext';
import { motion } from 'framer-motion';
import Button from '../components/Button';

const VotingView = () => {
    const { toNextPhase, players } = useGame();

    const handleReveal = () => {
        toNextPhase(GAME_STATES.RESULTS);
    };

    return (
        <div className="w-full h-full flex flex-col gap-4">
            <div className="text-center mb-2">
                <h2 className="text-2xl font-bold text-neon-pink">Who is the Imposter?</h2>
                <p className="text-gray-400 text-sm">Tap a player to accuse (optional)</p>
            </div>

            <div className="flex-1 overflow-y-auto grid grid-cols-2 gap-3 pb-4">
                {players.map((p) => (
                    <motion.button
                        key={p.id}
                        whileTap={{ scale: 0.95 }}
                        className="p-4 rounded-xl flex flex-col items-center gap-2 border border-white/10 bg-white/5 hover:bg-red-500/10 hover:border-red-500/50 transition"
                    >
                        <span className="text-3xl">{p.avatar}</span>
                        <span className="font-bold text-sm">{p.name}</span>
                    </motion.button>
                ))}
            </div>

            <Button onClick={handleReveal} variant="danger" className="w-full shadow-neon-pink/20 shrink-0">
                Reveal Results
            </Button>
        </div>
    );
};

export default VotingView;
