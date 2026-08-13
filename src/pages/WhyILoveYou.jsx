import { useState } from 'react';
import Nav from '../components/Nav';
import { motion } from 'framer-motion';

export default function WhyILoveYou() {
  const reasons = [
    { front: "Your Smile", back: "It lights up the room and my entire world." },
    { front: "Your Support", back: "You are my biggest cheerleader, and thank you for always being there when i need you the most." },
    { front: "Your Brain", back: "You're the smartest person I know, i mean my Sheldon to my Amy." },
    { front: "your Love", back: "i've never felt this way about anyone before." },
  ];

  return (
    <div className="page">
      <Nav />
      <h1>💌 Why I Love You</h1>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', maxWidth: '1000px', marginTop: '40px'}}>
        {reasons.map((item, i) => (
          <FlipCard key={i} front={item.front} back={item.back} />
        ))}
      </div>
    </div>
  );
}

function FlipCard({ front, back }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }} 
      onClick={() => setFlipped(!flipped)}
      style={{ height: '220px', width: '100%', cursor: 'pointer', perspective: '1000px', maxWidth: '300px', margin: '0 auto' }}
    >
      <div style={{ width: '100%', height: '100%', position: 'relative', transformStyle: 'preserve-3d', transition: 'transform 0.6s', transform: flipped ? 'rotateY(180deg)' : 'none' }}>
        
        {/* Front Side */}
        <div className="flip-card-face flip-card-front" style={{ position: 'absolute', width: '100%', height: '100%', backfaceVisibility: 'hidden' }}>
          {front}
        </div>
        
        {/* Back Side */}
        <div className="flip-card-face flip-card-back" style={{ position: 'absolute', width: '100%', height: '100%', backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
          {back}
        </div>
      </div>
    </motion.div>
  );
}