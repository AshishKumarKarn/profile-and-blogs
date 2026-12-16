import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

test('home page introduces Ashish and links to every page', () => {
  window.scrollTo = () => {};
  const { getByText } = render(<App />);
  expect(getByText(/^staff software engineer, java/i)).toBeInTheDocument();
  ['Profile', 'Blog', 'Contact'].forEach((name) => expect(getByText(name)).toBeInTheDocument());
});
