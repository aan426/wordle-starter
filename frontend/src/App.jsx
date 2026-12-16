import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';

import Home from './pages/HomePage';
import Wordle from './pages/Wordle';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/wordle" element={<Wordle />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;