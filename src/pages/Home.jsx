import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="page">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        className="gallery-grid" 
        style={{display: 'flex', flexDirection: 'column', gap: '20px'}}
      >
        <h1 style={{marginBottom: '30px'}}>Welcome to our journey</h1>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center'}}>
          <Link to="/story" className="btn-primary" style={{minWidth: '200px'}}>📖 Our Story</Link>
          <Link to="/gallery" className="btn-primary" style={{minWidth: '200px'}}>📸 Memories</Link>
          <Link to="/why" className="btn-primary" style={{minWidth: '200px'}}>💌 Why I Love You</Link>
          <Link to="/song" className="btn-primary" style={{minWidth: '200px'}}>🎵 Our Song</Link>
          <Link to="/secret" className="btn-primary" style={{minWidth: '200px'}}>🔐 Secret</Link>
          <Link to="/finale" className="btn-primary" style={{minWidth: '200px'}}>🎁 Final Surprise</Link>
        </div>
      </motion.div>
    </div>
  );
}