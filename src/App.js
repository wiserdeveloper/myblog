import React from 'react';
import { Route, Routes } from 'react-router-dom';
import './App.css';

// Pages
import Header from './Components/Header';
import Home from './Pages/Home';
import About from './Pages/About';

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  );
}

export default App;
