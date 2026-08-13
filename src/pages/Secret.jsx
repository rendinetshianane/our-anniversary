import { useState } from 'react';
import Nav from '../components/Nav';
import { useNavigate } from 'react-router-dom';

export default function Secret() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Change '13082023' to whatever secret date/word you want!
    if (password === '13082023') {
      navigate('/finale');
    } else {
      setError(true);
    }
  };

  return (
    <div className="page">
      <Nav />
      <h1>🔐 A Little Secret</h1>
      <p style={{marginTop: '20px', color: 'var(--text-muted)'}}>Enter our special date to reveal the final page...</p>
      <form onSubmit={handleSubmit} style={{marginTop: '30px', display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center'}}>
        <input 
          type="password" 
          placeholder="DDMMYYYY" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)}
          style={{padding: '15px', borderRadius: '10px', border: '1px solid #555', background: '#222', color: 'white', width: '250px'}}
        />
        {error && <p style={{color: 'red'}}>Incorrect! Try our anniversary (DDMMYYYY)</p>}
        <button type="submit" className="btn-primary">Unlock ❤️</button>
      </form>
    </div>
  );
}