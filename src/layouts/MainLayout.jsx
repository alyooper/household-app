import { Outlet } from 'react-router-dom';
import NavBar from '../components/NavBar';
import './MainLayout.css';

export default function MainLayout() {
  return (
    <div className="app-shell">
      <NavBar />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
