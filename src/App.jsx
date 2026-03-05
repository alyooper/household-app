import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import Chores from './pages/Chores';
import Calendar from './pages/Calendar';
import GroceryList from './pages/GroceryList';
import Recipes from './pages/Recipes';
import GuestMode from './pages/GuestMode';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="chores" element={<Chores />} />
          <Route path="calendar" element={<Calendar />} />
          <Route path="grocery" element={<GroceryList />} />
          <Route path="recipes" element={<Recipes />} />
          <Route path="guest" element={<GuestMode />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
