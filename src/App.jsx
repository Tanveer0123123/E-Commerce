
import './App.css';
import { Routes, Route } from "react-router-dom";
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import UserDashboard from './components/userdashboard/UserDashboard';
import CartPage from './components/userdashboard/CartPage';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route path="/signup" element={<SignUp />} />

      <Route path="/userdashboard" element={<UserDashboard/>} />
      <Route path="/cart" element={<CartPage />} />

      <Route path="*" element={<Login />} />
    </Routes>
  );
}

export default App;

