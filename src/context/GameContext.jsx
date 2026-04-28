import { createContext, useContext } from 'react';

const GameContext = createContext(null);

export function GameProvider({ children }) {
  return (
    <GameContext.Provider value={{}}>
      {children}
    </GameContext.Provider>
  );
}

export function useGameContext() {
  return useContext(GameContext);
}

export default GameContext;
