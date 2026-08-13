import { useState, useRef } from 'react';
import Nav from '../components/Nav';
import { FaPlay, FaPause } from 'react-icons/fa';
import songFile from '../assets/song.mp3'; // <--- This imports your music!

export default function OurSong() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="page">
      <Nav />
      <h1>🎵 Our Song</h1>
      <div style={{marginTop: '40px', background: 'var(--card-bg)', padding: '40px', borderRadius: '20px', textAlign: 'center', boxShadow: 'var(--shadow)', maxWidth: '500px', width: '100%'}}>
        
        {/* This creates the audio player behind the scenes */}
        <audio ref={audioRef} src={songFile} onEnded={() => setIsPlaying(false)} />
        
        <h2 style={{color: 'var(--text-dark)', marginBottom: '10px'}}>"We Belong Together"</h2>
        <p style={{color: 'var(--text-muted)', marginBottom: '30px', fontStyle: 'italic'}}>Mariah Carey</p>
        
        <button onClick={togglePlay} className="btn-primary" style={{padding: '15px 30px', fontSize: '1.1rem', width: '100%'}}>
          {isPlaying ? <FaPause /> : <FaPlay />} {isPlaying ? " Pause" : " Play Our Song"}
        </button>
        
        <p style={{marginTop: '30px', color: 'var(--text-dark)', fontStyle: 'italic', lineHeight: '1.6'}}>
          "And I know we'll always be together... <br/> Cause you're my baby, I'm your lady..."
        </p>
      </div>
    </div>
  );
}