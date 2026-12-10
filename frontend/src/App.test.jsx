import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import App from './App';

// Мокаем fetch, чтобы тест не ходил в реальный API
global.fetch = vi.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve([]),
  })
);

describe('App', () => {
  it('отображает заголовок', () => {
    render(<App />);
    expect(screen.getByText(/Управление ПО/i)).toBeInTheDocument();
  });

  it('отображает сообщение "Данных пока нет" при пустом списке', async () => {
    render(<App />);
    const emptyMessage = await screen.findByText(/Данных пока нет/i);
    expect(emptyMessage).toBeInTheDocument();
  });
});