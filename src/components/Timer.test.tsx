import React from 'react';
import { render, screen } from '@testing-library/react';
import Timer from './Timer';

describe('Timer Component', () => {
  test('renders timer with correct format for seconds', () => {
    render(<Timer time={45} />);
    expect(screen.getByText('0:45')).toBeInTheDocument();
  });

  test('renders timer with correct format for minutes and seconds', () => {
    render(<Timer time={125} />);
    expect(screen.getByText('2:05')).toBeInTheDocument();
  });

  test('pads seconds with zero when less than 10', () => {
    render(<Timer time={65} />);
    expect(screen.getByText('1:05')).toBeInTheDocument();
  });
});