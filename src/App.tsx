import { ThemeProvider } from './contexts/ThemeContext';
import { BoardProvider } from './contexts/BoardContext';
import { Board } from './components/Board';

function App() {
  return (
    <ThemeProvider>
      <BoardProvider>
        <Board />
      </BoardProvider>
    </ThemeProvider>
  );
}

export default App;
