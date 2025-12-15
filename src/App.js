import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import Countries from './pages/Countries';
import CountryProfile from './pages/CountryProfile';
import Info from './pages/Info';
import Food from './pages/Food';
import NotFound from './pages/NotFound';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/countries" element={<Countries />} />
        <Route path="/countries/:id" element={<CountryProfile />}>
          <Route path="info" element={<Info />} />
          <Route path="food" element={<Food />} />
        </Route>
        <Route path="/all-countries" element={<Navigate to="/countries" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
