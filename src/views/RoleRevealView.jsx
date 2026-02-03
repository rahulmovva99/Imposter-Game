import React, { useState, useEffect } from 'react';
import { useGame } from '../context/GameContext';
import Button from '../components/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, User } from 'lucide-react';

const RoleRevealView = () => {
    const { currentPlayer, nextPlayer, secretWord, category, imposterIds, hint } = useGame();

    // Internal step: 'PASS' (Wait for person), 'REVEAL' (Show button), 'SHOWING' (Show role)
    const [step, setStep] = useState('PASS');

    useEffect(() => {
        setStep('PASS');
    }, [currentPlayer]);

    const isImposter = imposterIds.includes(currentPlayer.id);

    return (
        <div className="w-full h-full flex flex-col items-center justify-center text-center">
            <AnimatePresence mode="wait">

                {step === 'PASS' && (
                    <motion.div
                        key="pass"
                        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                        className="flex flex-col items-center gap-6"
                    >
                        <div className="text-6xl mb-4">{currentPlayer.avatar}</div>
                        <h2 className="text-3xl font-bold">Pass to <span className="text-neon-green">{currentPlayer.name}</span></h2>
                        <p className="text-gray-500">Don't look until it's your turn!</p>
                        <Button onClick={() => setStep('REVEAL')} className="mt-8">
                            I am {currentPlayer.name}
                        </Button>
                    </motion.div>
                )}

                {step === 'REVEAL' && (
                    <motion.div
                        key="reveal"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="flex flex-col items-center gap-6 w-full"
                    >
                        <h3 className="text-gray-400 uppercase tracking-widest text-xs">Tap to see your role</h3>
                        <motion.div
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setStep('SHOWING')}
                            className="w-64 h-64 bg-white/5 rounded-3xl border-2 border-dashed border-white/20 flex items-center justify-center cursor-pointer hover:bg-white/10 transition"
                        >
                            <Eye size={48} className="text-gray-400" />
                        </motion.div>
                    </motion.div>
                )}

                {step === 'SHOWING' && (
                    <motion.div
                        key="showing"
                        initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center gap-6 w-full"
                    >
                        <div className={`p-8 rounded-3xl border-2 w-full max-w-xs ${isImposter ? 'bg-black border-neon-green shadow-neon-green/30' : 'bg-black border-neon-blue shadow-neon-blue/30'} shadow-lg`}>
                            {isImposter ? (
                                <>
                                    <p className="text-neon-green font-bold uppercase mb-2">You are the</p>
                                    <h1 className="text-4xl font-black text-white italic tracking-tighter">IMPOSTER</h1>
                                    <p className="text-xs text-gray-400 mt-4">Category: {category}</p>
                                    <div className="mt-4 bg-white/10 px-4 py-2 rounded-lg border border-neon-green/30">
                                        <p className="text-xs text-neon-green uppercase tracking-wider font-bold">Hint: {hint}</p>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <p className="text-neon-blue font-bold uppercase mb-2">Secret Word</p>
                                    <h1 className="text-3xl font-black text-white">{secretWord}</h1>
                                    <p className="text-xs text-gray-400 mt-4">Category: {category}</p>
                                </>
                            )}
                        </div>

                        <Button onClick={nextPlayer} variant="secondary">
                            Got it
                        </Button>
                    </motion.div>
                )}

            </AnimatePresence>
        </div>
    );
};

export default RoleRevealView;
