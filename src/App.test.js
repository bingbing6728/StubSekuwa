// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders StubSekuwa title', () => {
    render(<App />);
    const titleElement = screen.getByText(/StubSekuwa/i);
    expect(titleElement).toBeInTheDocument();
});
