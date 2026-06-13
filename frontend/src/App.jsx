import { Routes, Route } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Home from './pages/Home';
import Explore from './pages/Explore';
import MonasteryDetail from './pages/MonasteryDetail';
import Festivals from './pages/Festivals';
import Login from './pages/Login';
import Register from './pages/Register';
import Favourites from './pages/Favourites';
import Itinerary from './pages/Itinerary';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/common/ProtectedRoute';

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/"              element={<Home />} />
          <Route path="/explore"       element={<Explore />} />
          <Route path="/monastery/:id" element={<MonasteryDetail />} />
          <Route path="/festivals"     element={<Festivals />} />
          <Route path="/login"         element={<Login />} />
          <Route path="/register"      element={<Register />} />
          <Route path="/favourites"    element={<Favourites />} />
          <Route path="/itinerary"     element={<Itinerary />} />
          <Route path="/admin" element={
            <ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>
          } />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
