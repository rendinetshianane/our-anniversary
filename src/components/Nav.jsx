import { Link } from 'react-router-dom';

export default function Nav() {
  return (
    <nav>
      <Link to="/home">Home</Link>
      <Link to="/story">Story</Link>
      <Link to="/gallery">Pics</Link>
      <Link to="/song">Song</Link>
    </nav>
  );
}