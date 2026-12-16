import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';

import Home from './pages/HomePage';
import WordleChoice from './pages/WordleChoice';
// import WordleBoard from './pages/WordleBoard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/wordle" element={<WordleChoice />} />
        {/* <Route path="/wordle/board" element={<WordleBoard />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;