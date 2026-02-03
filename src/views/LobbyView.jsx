import React from 'react';
import { useGame } from '../context/GameContext';
import Button from '../components/Button';
import { motion } from 'framer-motion';
import { Copy, User, Crown } from 'lucide-react';

const LobbyView = () => {
    const { roomId, players, isHost, startGame } = useGame();

    const copyRoomId = () => {
        navigator.clipboard.writeText(roomId);
        // Could add toast here
    };

    return (
        <div className="w-full h-full flex flex-col gap-6">
            {/* Room Code Card */}
            <motion.div
                initial={{ scale: 0.9 }} animate={{ scale: 1 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center relative overflow-hidden"
            >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-green to-neon-blue" />
                <p className="text-gray-400 text-sm uppercase tracking-widest mb-2">Room Code</p>

                <div
                    onClick={copyRoomId}
                    className="flex items-center justify-center gap-3 text-4xl font-mono font-bold text-white cursor-pointer hover:scale-105 transition-transform"
                >
                    {roomId}
                    <Copy size={20} className="text-gray-500" />
                </div>
                <p className="text-xs text-gray-500 mt-2">Tap code to copy</p>
            </motion.div>

            {/* Players List */}
            <div className="flex-1 bg-black/20 rounded-2xl p-4 overflow-y-auto min-h-[300px]">
                <h3 className="text-gray-400 text-sm uppercase mb-4 sticky top-0 bg-transparent flex justify-between">
                    <span>Players</span>
                    <span>{players.length} Joined</span>
                </h3>

                <div className="space-y-3">
                    {players.map((p) => (
                        <motion.div
                            key={p.id}
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5"
                        >
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-blue to-purple-600 flex items-center justify-center text-xl">
                                {p.avatar}
                            </div>
                            <div className="flex-1">
                                <p className="font-bold">{p.name} {p.id === useGame().myId && '(You)'}</p>
                            </div>
                            {p.isHost && <Crown size={20} className="text-neon-green" />}
                        </motion.div>
                    ))}
                </div>
            </div>

            {isHost ? (
                <Button
                    onClick={startGame}
                    disabled={players.length < 2} // TODO limit back to 3
                    className="w-full shadow-neon-green/20"
                >
                    Start Game
                </Button>
            ) : (
                <div className="text-center p-4 text-gray-400 animate-pulse">
                    Waiting for host to start...
                </div>
            )}
        </div>
    );
};

export default LobbyView;
