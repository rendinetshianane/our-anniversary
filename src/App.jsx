import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Landing from './pages/Landing';
import Home from './pages/Home';
import Story from './pages/Story';
import Gallery from './pages/Gallery';
import WhyILoveYou from './pages/WhyILoveYou';
import OurSong from './pages/OurSong';
import Secret from './pages/Secret';
import Finale from './pages/Finale';
import './App.css';

function App() {
  return (
    <Router>
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/home" element={<Home />} />
          <Route path="/story" element={<Story />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/why" element={<WhyILoveYou />} />
          <Route path="/song" element={<OurSong />} />
          <Route path="/secret" element={<Secret />} />
          <Route path="/finale" element={<Finale />} />
        </Routes>
      </AnimatePresence>
    </Router>
  );
}

export default App;