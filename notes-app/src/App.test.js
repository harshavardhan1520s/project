import { render, screen } from '@testing-library/react';
import App from './App';

test('renders my notes header', () => {
  render(<App />);
  const linkElement = screen.getByText(/my notes/i);
  expect(linkElement).toBeInTheDocument();
});
