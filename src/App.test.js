import { render, screen } from '@testing-library/react';
import App from './App';

test('renders GPS tracker title', () => {
  render(<App />);
  const titleElement = screen.getByText(/Suivi GPS en temps réel/i);
  expect(titleElement).toBeInTheDocument();
});
