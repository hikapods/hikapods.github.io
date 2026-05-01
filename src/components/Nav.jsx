import { NavLink } from 'react-router-dom';
import '../styles/nav.css';

const links = [
  { to: '/research', label: 'Research' },
  { to: '/work', label: 'Work' },
  { to: '/writing', label: 'Writing' },
  { to: '/making', label: 'Making' },
  { to: '/hobbies', label: 'Hobbies' }
];

function Nav() {
  return (
    <header className="nav-wrap">
      <nav className="nav">
        <NavLink to="/" className="brand">Mahika</NavLink>
        <div className="nav-links" aria-label="Primary navigation">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className="nav-link">
              {link.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}

export default Nav;
