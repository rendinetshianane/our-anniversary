import { useState } from 'react';
import { motion } from 'framer-motion';
import Nav from '../components/Nav';

export default function Story() {
  const events = [
    { 
      date: "August 2023", 
      title: "First Meeting", 
      desc: "I remember meeting you and seeing your math homework, which I then found a way to spend more time with you by asking you to be on my applied math group. And look at us now !!!!!" 
    },
    { 
      date: "2024", 
      title: "Honeymoon Phase", 
      desc: "We enjoyed this year! I mean, we were even staying together and surprisingly you didn't mind being with me 24/7." 
    },
    { 
      date: "2025", 
      title: "Trials & Tribulations", 
      desc: "I don't have to say much. All I can say is that I am grateful for every moment we have shared (Good and Bad)." 
    },
    { 
      date: "Present", 
      title: "To More Years", 
      desc: "I love that I had this journey with you. Here's to forever, more laughs, and many more adventures." 
    }
  ];

  return (
    <div className="page">
      <Nav />
      <h1 style={{marginBottom: '10px', textAlign: 'center'}}>📖 Our Story</h1>
      <p style={{color: 'var(--text-muted)', marginBottom: '20px', textAlign: 'center'}}>Tap a card to reveal the memory!</p>
      
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', maxWidth: '1000px', width: '100%', marginTop: '20px'}}>
        {events.map((e, i) => (
          <FlipStoryCard key={i} event={e} index={i} />
        ))}
      </div>
    </div>
  );
}

// The interactive flip card component for the story
function FlipStoryCard({ event, index }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }} 
      whileInView={{ opacity: 1, x: 0 }} 
      transition={{ duration: 0.6 }}
      style={{ height: '300px', cursor: 'pointer', perspective: '1000px' }}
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
        
        {/* FRONT OF CARD (Title & Date) */}
        <div style={{ 
          position: 'absolute', 
          width: '100%', 
          height: '100%', 
          backfaceVisibility: 'hidden', 
          background: 'linear-gradient(135deg, var(--accent-rose), var(--accent-gold))', 
          borderRadius: '20px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '30px',
          textAlign: 'center',
          color: 'white',
          boxShadow: 'var(--shadow)'
        }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', marginBottom: '10px' }}>
            {event.title}
          </h3>
          <p style={{ fontSize: '1rem', opacity: 0.9 }}>
            {event.date}
          </p>
          <p style={{position: 'absolute', bottom: '20px', fontSize: '0.8rem', opacity: 0.7}}>Tap to read more 📖</p>
        </div>

        {/* BACK OF CARD (The Story Description) */}
        <div style={{ 
          position: 'absolute', 
          width: '100%', 
          height: '100%', 
          backfaceVisibility: 'hidden', 
          transform: 'rotateY(180deg)', 
          background: 'var(--card-bg)',
          borderRadius: '20px',
          padding: '30px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          boxShadow: 'var(--shadow)',
          border: '2px solid var(--accent-gold)'
        }}>
          <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: '1.05rem', color: 'var(--text-dark)', lineHeight: '1.6' }}>
            {event.desc}
          </p>
          <p style={{position: 'absolute', bottom: '15px', fontSize: '0.75rem', color: 'var(--text-muted)'}}>Tap to flip back</p>
        </div>

      </div>
    </motion.div>
  );
}