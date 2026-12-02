import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import requestService from './services/requests'
import App from './App'

vi.mock('./services/requests', () => ({
  default: {
    getAll: vi.fn(() => Promise.resolve([])),
    setToken: vi.fn(),
    remove: vi.fn(),
    decide: vi.fn(),
  },
}))

vi.mock('./services/login', () => ({
  default: {
    login: vi.fn(),
  },
}))

describe('App component', () => {
  test('renders the home view and toggles the theme', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: /requests/i })).toBeInTheDocument()
    expect(requestService.getAll).toHaveBeenCalled()

    const themeToggle = screen.getByRole('button', { name: /switch to dark mode/i })
    expect(themeToggle).toHaveAttribute('aria-pressed', 'false')
    fireEvent.click(themeToggle)

    expect(screen.getByRole('button', { name: /switch to light mode/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(document.querySelector('[data-theme="dark"]')).toBeInTheDocument()
  })
})
