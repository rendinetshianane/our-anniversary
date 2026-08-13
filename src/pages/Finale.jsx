import Nav from '../components/Nav';
import { motion } from 'framer-motion';

export default function Finale() {
  return (
    <div className="page" style={{justifyContent: 'center', textAlign: 'center', paddingTop: '60px'}}>
      <Nav />
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1, type: 'spring' }}
      >
        <h1>🎁 The Final Surprise</h1>
        <p style={{fontSize: '1.2rem', margin: '30px 0', lineHeight: '1.8'}}>
          Austin, <br/><br/>
          From the math homework to the aquarium, from the sad days to the best days... <br/>
          I love that I had this journey with you. <br/><br/>
          <span style={{color: 'var(--accent-pink)'}}>Here's to many more years, more laughs, and more picnics.</span>
        </p>
        <div style={{marginTop: '40px', fontSize: '3rem'}}>❤️✨</div>
      </motion.div>
    </div>
  );
}