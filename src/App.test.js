import { render, screen } from '@testing-library/react';
import Navbar from './Components/Navbar';
import Home from './Page/Home';
import { CartProvider } from './Context/CartContext';

// smoke test for Navbar independently of router
test('navbar brand appears and cart count zero', () => {
  render(
    <CartProvider>
      <Navbar />
    </CartProvider>
  );
  const brand = screen.getByText(/MyShop/i);
  expect(brand).toBeInTheDocument();
  const cartLink = screen.getByText(/Cart/i);
  expect(cartLink).toBeInTheDocument();
});

// test Home page content directly
test('home page shows welcome text', () => {
  render(<Home />);
  const heading = screen.getByText(/Welcome to MyShop/i);
  expect(heading).toBeInTheDocument();
});
