import React from 'react';
import { useGame, GAME_STATES } from '../context/GameContext';
import Button from '../components/Button';

const GameView = () => {
    const { toNextPhase, players, category } = useGame();

    const handleStartVoting = () => {
        toNextPhase(GAME_STATES.VOTING);
    };

    return (
        <div className="w-full flex flex-col items-center gap-6">
            <div className="bg-white/5 px-6 py-2 rounded-full border border-white/10">
                <p className="text-gray-400 text-xs uppercase tracking-widest">Category: <span className="text-neon-blue font-bold">{category}</span></p>
            </div>

            <div className="w-full text-center flex-1 overflow-y-auto">
                <p className="text-white text-lg font-bold mb-6">Discuss & Give Clues!</p>

                <div className="flex flex-col gap-3 w-full">
                    {players.map((p, i) => (
                        <div key={p.id} className="bg-white/5 p-4 rounded-xl flex items-center gap-4">
                            <div className="bg-white/10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono">{i + 1}</div>
                            <span className="text-2xl">{p.avatar}</span>
                            <span className="font-bold text-lg">{p.name}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="w-full pt-4 border-t border-white/10">
                <Button onClick={handleStartVoting} variant="danger" className="w-full">
                    Start Voting
                </Button>
            </div>
        </div>
    );
};

export default GameView;
