import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import MovieList from './components/MovieList';
import MovieDetail from './components/MovieDetail';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [moviesData, setMoviesData] = useState([]);

  useEffect(() => {
    fetch('/movies.json')
      .then(response => response.json())
      .then(data => setMoviesData(data));
  }, []);

  return (
    <BrowserRouter>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<MovieList movies={moviesData} />} />
          <Route path="/movie/:id" element={<MovieDetail movies={moviesData} />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
