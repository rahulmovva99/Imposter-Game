import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import Button from '../components/Button';
import { motion } from 'framer-motion';

const LandingView = () => {
    const { createGame, joinGame, error } = useGame();
    const [name, setName] = useState('');
    const [joinRoomId, setJoinRoomId] = useState('');
    const [mode, setMode] = useState('menu'); // 'menu', 'create', 'join'

    const handleCreate = () => {
        if (!name.trim()) return;
        createGame(name);
    };

    const handleJoin = () => {
        if (!name.trim() || !joinRoomId.trim()) return;
        joinGame(joinRoomId.toUpperCase(), name);
    };

    return (
        <div className="w-full flex flex-col font-sans">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl w-full"
            >
                {mode === 'menu' && (
                    <div className="flex flex-col gap-4">
                        <div className="text-center mb-6">
                            <p className="text-gray-400">The social deduction word game.</p>
                        </div>
                        <Button onClick={() => setMode('create')} variant="primary">Create Game</Button>
                        <Button onClick={() => setMode('join')} variant="secondary">Join Game</Button>
                    </div>
                )}

                {mode === 'create' && (
                    <div className="flex flex-col gap-4">
                        <h2 className="text-xl font-bold text-center mb-2">Host Game</h2>
                        <input
                            type="text"
                            placeholder="Enter your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="bg-black/50 border border-white/20 rounded-xl p-4 text-center focus:border-neon-green outline-none"
                        />
                        <Button onClick={handleCreate} disabled={!name}>Start Lobby</Button>
                        <button onClick={() => setMode('menu')} className="text-gray-500 text-sm hover:text-white mt-2">Back</button>
                    </div>
                )}

                {mode === 'join' && (
                    <div className="flex flex-col gap-4">
                        <h2 className="text-xl font-bold text-center mb-2">Join Game</h2>
                        <input
                            type="text"
                            placeholder="Enter Room Code"
                            value={joinRoomId}
                            onChange={(e) => setJoinRoomId(e.target.value)}
                            className="bg-black/50 border border-white/20 rounded-xl p-4 text-center uppercase tracking-widest font-mono focus:border-neon-blue outline-none"
                        />
                        <input
                            type="text"
                            placeholder="Enter your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="bg-black/50 border border-white/20 rounded-xl p-4 text-center focus:border-neon-blue outline-none"
                        />
                        <Button onClick={handleJoin} variant="secondary" disabled={!name || !joinRoomId}>Join Room</Button>
                        <button onClick={() => setMode('menu')} className="text-gray-500 text-sm hover:text-white mt-2">Back</button>
                    </div>
                )}

                {error && (
                    <div className="mt-4 p-3 bg-red-500/10 border border-red-500 text-red-500 rounded-lg text-center text-sm">
                        {error}
                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default LandingView;
