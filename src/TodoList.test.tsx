import TodoList from './TodoList';
import { test, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

test('clear removes added todo', () => {
  render(<TodoList />);

  fireEvent.change(screen.getByPlaceholderText('Description'), {
    target: { value: 'Buy milk' },
  });
  fireEvent.change(screen.getByPlaceholderText('Date'), {
    target: { value: '2026-03-24' },
  });

  fireEvent.click(screen.getByRole('button', { name: 'Add' }));

  expect(screen.getByText('Buy milk')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Clear' }));

  expect(screen.queryByText('Buy milk')).not.toBeInTheDocument();
});
