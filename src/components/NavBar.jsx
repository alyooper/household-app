import { NavLink } from 'react-router-dom';
import './NavBar.css';

const navItems = [
  { to: '/', label: 'Dashboard' },
  { to: '/chores', label: 'Chores' },
  { to: '/calendar', label: 'Calendar' },
  { to: '/grocery', label: 'Grocery List' },
  { to: '/recipes', label: 'Recipes' },
  { to: '/guest', label: 'Guest Mode' },
];

export default function NavBar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">Household</div>
      <ul className="navbar-links">
        {navItems.map(({ to, label }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === '/'}
              className={({ isActive }) => isActive ? 'active' : ''}
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
