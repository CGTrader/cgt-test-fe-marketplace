import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

test('renders the shop header', () => {
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByText(/90s shop/i)).toBeInTheDocument();
});

test('renders home page at root path', () => {
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByText(/welcome to our shop/i)).toBeInTheDocument();
});

test('renders product page for product A', () => {
  render(
    <MemoryRouter initialEntries={['/products/a']}>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByText(/Product A/i)).toBeInTheDocument();
  expect(screen.getByText(/10 USD/i)).toBeInTheDocument();
});

test('renders cart page at /cart', () => {
  render(
    <MemoryRouter initialEntries={['/cart']}>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByRole('heading', { name: /your cart/i })).toBeInTheDocument();
});
