import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import About from './pages/About';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <nav className="main-nav">
          <Link to="/" className="nav-logo">Nature.</Link>
          <div className="nav-links">
            <Link to="/">Explore</Link>
            <Link to="/destinations">Destinations</Link>
            <Link to="/about">About</Link>
          </div>
        </nav>
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>

        <footer className="main-footer">
          &copy; {new Date().getFullYear()} Nature Photography.
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
