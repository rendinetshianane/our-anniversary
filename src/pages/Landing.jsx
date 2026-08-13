import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';

export default function Landing() {
  useEffect(() => {
    // Creating floating hearts - now only 15 instead of 30
    const container = document.body;
    for(let i=0; i<15; i++) { 
      const heart = document.createElement('div');
      heart.className = 'heart-float';
      heart.innerHTML = '❤️';
      heart.style.left = Math.random() * 100 + 'vw';
      heart.style.animationDuration = Math.random() * 8 + 4 + 's';
      heart.style.fontSize = Math.random() * 20 + 15 + 'px';
      container.appendChild(heart);
    }
  }, []);

  return (
    <div className="page" style={{justifyContent: 'center', textAlign: 'center', paddingTop: '0'}}>
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
        style={{maxWidth: '600px'}}
      >
        <h1 style={{fontSize: '3.5rem', marginBottom: '20px', color: 'var(--text-dark)'}}>
          Happy Anniversary ❤️
        </h1>
        
        <p style={{fontSize: '1.5rem', color: 'var(--accent-rose)', marginBottom: '10px', fontWeight: '500'}}>
          Rendi & Austin
        </p>
        
        <p style={{fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '40px'}}>
          August 13, 2023
        </p>

        <Link to="/story" className="btn-primary">
          Start Our Story ❤️
        </Link>
      </motion.div>
    </div>
  );
}