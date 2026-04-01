import './App.css';
import NavBar from "./components/navbar/NavBar";
import { Routes, Route } from 'react-router-dom';
import LoginSignup from './pages/loginsignup/LoginSignup';
import Cart from './pages/cart/Cart';
import Shop from './pages/shop/Shop';

function App() {
  return (
    <div>
      <NavBar />
      <Routes>
        <Route path='/' element={<Shop />} />
        <Route path='/login' element={<LoginSignup />} />
        <Route path='/cart' element={<Cart />} />
      </Routes>
    </div>
  );
}

export default App;
