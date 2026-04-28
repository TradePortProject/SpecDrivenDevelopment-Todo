import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi } from 'vitest';
import App from '../App';

const mockTodos = [
  { id: 1, title: 'Buy groceries', completed: false },
  { id: 2, title: 'Learn OpenSpec', completed: true },
];

beforeEach(() => {
  global.fetch = vi.fn();
});

afterEach(() => {
  vi.restoreAllMocks();
});

function mockFetch(data, status = 200) {
  return Promise.resolve({
    ok: status < 400,
    status,
    json: () => Promise.resolve(data),
  });
}

describe('App — todo list', () => {
  it('shows empty state when no todos', async () => {
    fetch.mockResolvedValueOnce(mockFetch([]));
    render(<App />);
    expect(await screen.findByText(/no todos yet/i)).toBeInTheDocument();
  });

  it('renders todos fetched on mount', async () => {
    fetch.mockResolvedValueOnce(mockFetch(mockTodos));
    render(<App />);
    expect(await screen.findByText('Buy groceries')).toBeInTheDocument();
    expect(screen.getByText('Learn OpenSpec')).toBeInTheDocument();
  });

  it('completed todo has strikethrough class', async () => {
    fetch.mockResolvedValueOnce(mockFetch(mockTodos));
    render(<App />);
    const title = await screen.findByText('Learn OpenSpec');
    expect(title).toHaveClass('completed');
  });
});

describe('App — add todo', () => {
  it('adds a new todo on form submit', async () => {
    fetch
      .mockResolvedValueOnce(mockFetch([]))
      .mockResolvedValueOnce(mockFetch({ id: 3, title: 'New task', completed: false }, 201));

    render(<App />);
    await screen.findByText(/no todos yet/i);

    fireEvent.change(screen.getByPlaceholderText(/what needs to be done/i), {
      target: { value: 'New task' },
    });
    fireEvent.click(screen.getByRole('button', { name: /add/i }));

    expect(await screen.findByText('New task')).toBeInTheDocument();
  });

  it('clears input after adding', async () => {
    fetch
      .mockResolvedValueOnce(mockFetch([]))
      .mockResolvedValueOnce(mockFetch({ id: 3, title: 'New task', completed: false }, 201));

    render(<App />);
    await screen.findByText(/no todos yet/i);

    const input = screen.getByPlaceholderText(/what needs to be done/i);
    fireEvent.change(input, { target: { value: 'New task' } });
    fireEvent.click(screen.getByRole('button', { name: /add/i }));

    await screen.findByText('New task');
    expect(input.value).toBe('');
  });
});

describe('App — toggle complete', () => {
  it('toggles a todo when checkbox clicked', async () => {
    fetch
      .mockResolvedValueOnce(mockFetch([{ id: 1, title: 'Buy groceries', completed: false }]))
      .mockResolvedValueOnce(mockFetch({ id: 1, title: 'Buy groceries', completed: true }));

    render(<App />);
    const checkbox = await screen.findByRole('checkbox');
    fireEvent.click(checkbox);

    await waitFor(() => expect(checkbox).toBeChecked());
  });
});

describe('App — delete todo', () => {
  it('removes todo when delete clicked', async () => {
    fetch
      .mockResolvedValueOnce(mockFetch([{ id: 1, title: 'Buy groceries', completed: false }]))
      .mockResolvedValueOnce(Promise.resolve({ ok: true, status: 204, json: () => Promise.resolve() }));

    render(<App />);
    await screen.findByText('Buy groceries');

    fireEvent.click(screen.getByRole('button', { name: /×/i }));

    await waitFor(() =>
      expect(screen.queryByText('Buy groceries')).not.toBeInTheDocument()
    );
  });
});
