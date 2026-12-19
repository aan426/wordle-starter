import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';

import Home from './features/home/HomePage';
import WordleChoice from './features/wordle-choice/WordleChoice';
import WordleBoard from './features/wordle/WordleBoard';
import EndScreen from './features/end-screen/EndScreen'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/wordle" element={<WordleChoice />} />
        <Route path="/wordle/board" element={<WordleBoard />} />
        <Route path="/wordle/board/result" element={<EndScreen />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;