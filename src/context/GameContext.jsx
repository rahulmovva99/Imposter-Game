import React, { createContext, useContext, useState } from 'react';
import { getRandomWord } from '../utils/words';
import { nanoid } from 'nanoid';

const GameContext = createContext();

export const GAME_STATES = {
    SETUP: 'SETUP',
    ROLE_ASSIGNMENT: 'ROLE_ASSIGNMENT',
    PLAYING: 'PLAYING',
    VOTING: 'VOTING',
    RESULTS: 'RESULTS'
};

export const GameProvider = ({ children }) => {
    const [gameState, setGameState] = useState(GAME_STATES.SETUP);
    const [players, setPlayers] = useState([]);
    const [error, setError] = useState(null);

    const [settings, setSettings] = useState({
        imposterCount: 1,
        selectedCategories: []
    });

    // Game Play State
    const [secretWord, setSecretWord] = useState(null);
    const [hint, setHint] = useState(null);
    const [category, setCategory] = useState(null);
    const [imposterIds, setImposterIds] = useState([]);
    const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);

    // Add Player in Setup
    const addPlayer = (name) => {
        const newPlayer = {
            id: nanoid(),
            name,
            avatar: getAvatar(players.length)
        };
        setPlayers([...players, newPlayer]);
    };

    const removePlayer = (id) => {
        setPlayers(players.filter(p => p.id !== id));
    };

    const startGame = () => {
        if (players.length < 3) {
            setError("Need at least 3 players!");
            return;
        }
        setError(null);

        const { category: newCategory, word, hint: newHint } = getRandomWord(settings.selectedCategories);

        // Select multiple imposters
        const count = Math.min(settings.imposterCount, players.length - 1);
        const shuffledPlayers = [...players].sort(() => 0.5 - Math.random());
        const imposters = shuffledPlayers.slice(0, count);

        setCategory(newCategory);
        setSecretWord(word);
        setHint(newHint);
        setImposterIds(imposters.map(p => p.id));
        setCurrentPlayerIndex(0);

        setGameState(GAME_STATES.ROLE_ASSIGNMENT);
    };

    const nextPlayer = () => {
        if (currentPlayerIndex < players.length - 1) {
            setCurrentPlayerIndex(prev => prev + 1);
        } else {
            setGameState(GAME_STATES.PLAYING);
        }
    };

    const toNextPhase = (phase) => {
        setGameState(phase);
    };

    const resetGame = () => {
        setGameState(GAME_STATES.SETUP);
        setPlayers([]);
    };

    const playAgain = () => {
        setGameState(GAME_STATES.SETUP);
    };

    return (
        <GameContext.Provider value={{
            gameState, setGameState,
            players, addPlayer, removePlayer,
            settings, setSettings,
            startGame, nextPlayer, toNextPhase, resetGame, playAgain,
            secretWord, category, imposterIds, hint,
            currentPlayerIndex,
            currentPlayer: players[currentPlayerIndex],
            error, setError
        }}>
            {children}
        </GameContext.Provider>
    );
};

// Helper for avatars
const avatars = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮'];
const getAvatar = (index) => avatars[index % avatars.length];

export const useGame = () => useContext(GameContext);
