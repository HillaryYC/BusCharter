import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/layout/Navigation';
import Footer from './components/layout/Footer';
import WhatsAppWidget from './components/ui/WhatsAppWidget';
import Home from './pages/Home';
import About from './pages/About';
import Fleet from './pages/Fleet';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-primary-dark text-white overflow-x-hidden">
        <Navigation />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/fleet" element={<Fleet />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppWidget />
      </div>
    </Router>
  );
};

export default App;