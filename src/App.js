import './App.css';
import { Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Home from './Page/Home';
import Products from './Page/Products';
import ProductDetail from './Page/ProductDetails';
import Cart from './Page/Cart';
import About from './Page/About';
import Contact from './Page/Contact';

function App() {
  return (
    <div className="App">
      <Navbar />
      {/* main routing area */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
}
export default App;
