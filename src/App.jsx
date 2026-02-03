import React from 'react';
import { GameProvider, useGame, GAME_STATES } from './context/GameContext';
import Layout from './components/Layout';
import SetupView from './views/SetupView';
import RoleRevealView from './views/RoleRevealView';
import GameView from './views/GameView';
import VotingView from './views/VotingView';
import ResultsView from './views/ResultsView';

const GameContainer = () => {
  const { gameState } = useGame();

  const renderView = () => {
    switch (gameState) {
      case GAME_STATES.SETUP:
        return <SetupView />;
      case GAME_STATES.ROLE_ASSIGNMENT:
        return <RoleRevealView />;
      case GAME_STATES.PLAYING:
        return <GameView />;
      case GAME_STATES.VOTING:
        return <VotingView />;
      case GAME_STATES.RESULTS:
        return <ResultsView />;
      default:
        return <SetupView />;
    }
  };

  return (
    <Layout>
      {renderView()}
    </Layout>
  );
};

function App() {
  return (
    <GameProvider>
      <GameContainer />
    </GameProvider>
  );
}

export default App;
