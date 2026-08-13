import { useState } from 'react';
import Nav from '../components/Nav';
import { motion } from 'framer-motion';
import img1 from '../assets/1.jpeg';
import img2 from '../assets/2.jpeg';
import img3 from '../assets/3.jpeg';
import img4 from '../assets/4.jpeg';
import img5 from '../assets/5.jpeg';
import img6 from '../assets/6.jpeg';
import img7 from '../assets/7.jpeg';
import img8 from '../assets/8.jpeg';
import img9 from '../assets/9.jpeg';
import img10 from '../assets/10.jpeg';
import img11 from '../assets/11.jpeg';
import img12 from '../assets/12.jpeg';
import img13 from '../assets/13.jpeg';
import img14 from '../assets/14.jpeg';
import img15 from '../assets/15.jpeg';
import img16 from '../assets/16.jpeg';

export default function Gallery() {
  const memories = [
    { id: 1, desc: "First time buying clothes together", img: img1 },
    { id: 2, desc: "Our first official conversation", img: img2 },
    { id: 3, desc: "First time meeting, at the computer Lab ", img: img3 },
    { id: 4, desc: "First time at the library", img: img4 },
    { id: 5, desc: "The first sad day in our relationship", img: img5 },
    { id: 6, desc: "Us against the world", img: img6 },
    { id: 7, desc: "Our first lunch together", img: img7 },
    { id: 8, desc: "Trying to be gangsters", img: img8 },
    { id: 9, desc: "First time living together", img: img9 },
    { id: 10, desc: "Our second best date", img: img10 },
    { id: 11, desc: "Surprising my baby on his birthday", img: img11 },
    { id: 12, desc: "you bought me flowers for the first time", img: img12 },
    { id: 13, desc: "Our first picnic together", img: img13 },
    { id: 14, desc: "Austin trying seafood for the first time", img: img14 },
    { id: 15, desc: "First time taking him to church", img: img15 },
    { id: 16, desc: "Our first time at the aquarium", img: img16 },
  ];

  return (
    <div className="page" style={{paddingBottom: '100px'}}>
      <Nav />
      <h1 style={{textAlign: 'center', marginBottom: '20px'}}>📸 Our Memories</h1>
      <p style={{color: 'var(--text-muted)', marginBottom: '20px', textAlign: 'center'}}>Tap a card to reveal the photo!</p>
      
      <div className="gallery-grid" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '30px', maxWidth: '1200px', width: '100%', marginTop: '20px'}}>
        {memories.map((m) => (
          <FlipMemoryCard key={m.id} memory={m} />
        ))}
      </div>
    </div>
  );
}

// The new interactive flip component
function FlipMemoryCard({ memory }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.5 }}
      style={{ height: '320px', cursor: 'pointer', perspective: '1000px' }}
      onClick={() => setFlipped(!flipped)}
    >
      <div style={{ 
        width: '100%', 
        height: '100%', 
        position: 'relative', 
        transformStyle: 'preserve-3d', 
        transition: 'transform 0.6s cubic-bezier(0.4, 0.0, 0.2, 1)', 
        transform: flipped ? 'rotateY(180deg)' : 'none' 
      }}>
        
        {/* FRONT OF CARD (The Text) */}
        <div style={{ 
          position: 'absolute', 
          width: '100%', 
          height: '100%', 
          backfaceVisibility: 'hidden', 
          background: 'linear-gradient(135deg, var(--accent-rose), var(--accent-gold))', 
          borderRadius: '20px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '30px',
          textAlign: 'center',
          color: 'white',
          boxShadow: 'var(--shadow)'
        }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.3rem', lineHeight: '1.6' }}>
            {memory.desc}
          </h3>
          <p style={{position: 'absolute', bottom: '20px', fontSize: '0.8rem', opacity: 0.7}}>Tap to see 📸</p>
        </div>

        {/* BACK OF CARD (The Photo) */}
        <div style={{ 
          position: 'absolute', 
          width: '100%', 
          height: '100%', 
          backfaceVisibility: 'hidden', 
          transform: 'rotateY(180deg)', 
          background: 'white',
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: 'var(--shadow)'
        }}>
          <img 
            src={memory.img} 
            alt="Memory" 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
          />
        </div>

      </div>
    </motion.div>
  );
}