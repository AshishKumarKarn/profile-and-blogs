import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

test('home page introduces Ashish and links to every page', () => {
  window.scrollTo = () => {};
  global.fetch = () => new Promise(() => {});
  const { getByText } = render(<App />);
  expect(getByText(/stay up at market open/i)).toBeInTheDocument();
  ['Profile', 'Blog', 'Contact'].forEach((name) => expect(getByText(name)).toBeInTheDocument());
});
