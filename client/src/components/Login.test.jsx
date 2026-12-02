import { render, screen } from '@testing-library/react'
import Login from './Login'

describe('Login component', () => {
  test('renders login form with username and password fields', () => {
    render(<Login login={() => {}} />)

    const usernameField = screen.getByLabelText(/username/i)
    const passwordField = screen.getByLabelText(/password/i)
    const loginButton = screen.getByRole('button', { name: /login/i })

    expect(usernameField).toBeInTheDocument()
    expect(passwordField).toBeInTheDocument()
    expect(loginButton).toBeInTheDocument()
  })
})
