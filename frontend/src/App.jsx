import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';

import Home from './features/home/HomePage';
import WordleChoice from './features/wordle-choice/WordleChoice';
import WordleBoard from './features/wordle/WordleBoard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/wordle" element={<WordleChoice />} />
        <Route path="/wordle/board" element={<WordleBoard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;