import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { WORD_CATEGORIES } from '../utils/words';
import Button from '../components/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X } from 'lucide-react';

const SetupView = () => {
    const { players, addPlayer, removePlayer, startGame, error, setError, settings, setSettings } = useGame();
    const [name, setName] = useState('');

    const handleAdd = (e) => {
        e.preventDefault();
        if (!name.trim()) return;
        addPlayer(name.trim());
        setName('');
        setError(null);
    };

    const toggleCategory = (cat) => {
        const current = settings.selectedCategories;
        const updated = current.includes(cat)
            ? current.filter(c => c !== cat)
            : [...current, cat];
        setSettings({ ...settings, selectedCategories: updated });
    };

    const updateImposterCount = (delta) => {
        const newCount = settings.imposterCount + delta;
        if (newCount > 0 && newCount <= 3) {
            setSettings({ ...settings, imposterCount: newCount });
        }
    };

    return (
        <div className="w-full h-full flex flex-col gap-4">

            <div className="px-2">
                <h2 className="text-xl font-bold text-white mb-4">Lobby Setup</h2>

                <div className="bg-white/5 rounded-xl p-4 border border-white/10 space-y-4">
                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <label className="text-xs text-gray-400 uppercase font-bold">Imposter Count</label>
                            <span className="font-bold text-xl text-neon-green">{settings.imposterCount}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <button onClick={() => updateImposterCount(-1)} className="flex-1 h-8 bg-white/10 rounded-lg hover:bg-white/20 transition font-bold">-</button>
                            <button onClick={() => updateImposterCount(1)} className="flex-1 h-8 bg-white/10 rounded-lg hover:bg-white/20 transition font-bold">+</button>
                        </div>
                    </div>

                    <div>
                        <label className="text-xs text-gray-400 uppercase font-bold block mb-2">Categories</label>
                        <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto custom-scrollbar pr-1">
                            {Object.keys(WORD_CATEGORIES).map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => toggleCategory(cat)}
                                    className={`text-[10px] px-2 py-1 rounded-md border transition-colors ${settings.selectedCategories.length === 0 || settings.selectedCategories.includes(cat)
                                        ? 'bg-neon-blue/20 border-neon-blue text-white'
                                        : 'bg-transparent border-gray-700 text-gray-500'
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                        <p className="text-[10px] text-gray-500 mt-2 text-center italic">*Select none to use ALL categories</p>
                    </div>
                </div>
            </div>

            <form onSubmit={handleAdd} className="flex gap-2">
                <input
                    type="text"
                    placeholder="Enter player name..."
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="flex-1 bg-white/10 border border-white/20 rounded-full px-6 py-3 focus:border-neon-green outline-none text-sm"
                />
                <button
                    type="submit"
                    className="bg-neon-green text-black rounded-full w-12 h-12 flex items-center justify-center font-bold hover:scale-105 transition"
                >
                    <Plus size={20} />
                </button>
            </form>

            <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar min-h-0 bg-white/5 rounded-2xl p-2 border border-white/5">
                <AnimatePresence>
                    {players.map((p) => (
                        <motion.div
                            key={p.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, x: -100 }}
                            className="flex items-center justify-between bg-black/20 p-3 rounded-xl border border-white/5"
                        >
                            <div className="flex items-center gap-3">
                                <span className="text-xl">{p.avatar}</span>
                                <span className="font-bold text-sm">{p.name}</span>
                            </div>
                            <button onClick={() => removePlayer(p.id)} className="text-gray-600 hover:text-red-500">
                                <X size={16} />
                            </button>
                        </motion.div>
                    ))}
                </AnimatePresence>
                {players.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-full text-gray-600 gap-2">
                        <span className="text-4xl text-gray-700">👥</span>
                        <p className="text-xs">Add 3+ players to start</p>
                    </div>
                )}
            </div>

            {error && <p className="text-red-500 text-xs text-center">{error}</p>}

            <Button
                onClick={startGame}
                disabled={players.length < 3}
                className="w-full shadow-neon-green/20 shrink-0"
            >
                Start Game ({players.length})
            </Button>
        </div>
    );
};

export default SetupView;
