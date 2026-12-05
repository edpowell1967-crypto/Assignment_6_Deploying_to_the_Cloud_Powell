import { render } from '@testing-library/react';
import { describe, test, expect } from 'vitest';
import App from '../App';

describe('Task Tracker Frontend', () => {
  test('renders application', () => {
    render(<App />);
    expect(true).toBe(true);
  });
});