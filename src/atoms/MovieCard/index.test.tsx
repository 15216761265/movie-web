import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import MovieCard from './index';
import { Movie } from '@/services/types';

// Mock the antd components that are not easily testable in a JSDOM environment
vi.mock('antd', async () => {
  const antd = await vi.importActual('antd');
  return {
    ...antd,
    Rate: () => <div data-testid="rate">Rate</div>,
  };
});

const mockMovie: Movie = {
  id: 1,
  title: 'Test Movie',
  posterUrl: '/test_poster.jpg',
  releaseYear: '2023',
  rating: 8.0,
  genres: [28, 35], // Action, Comedy
};

describe('MovieCard', () => {
  it('renders movie information correctly', () => {
    render(
      <MemoryRouter>
        <MovieCard movie={mockMovie} />
      </MemoryRouter>
    );

    // Check for title and year
    expect(screen.getByText('Test Movie (2023)')).toBeInTheDocument();

    // Check for genre tags
    expect(screen.getByText('Action')).toBeInTheDocument();
    expect(screen.getByText('Comedy')).toBeInTheDocument();

    // Check that the Rate component is rendered
    expect(screen.getByTestId('rate')).toBeInTheDocument();
  });
});
