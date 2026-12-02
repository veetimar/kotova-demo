import { render, screen } from '@testing-library/react'
import Notification from './Notification'

describe('Notification component', () => {
  test('renders the notification text', () => {
    render(<Notification text="Login successful" />)

    expect(screen.getByText('Login successful')).toBeInTheDocument()
  })

  test('renders nothing when there is no notification text', () => {
    const { container } = render(<Notification text="" />)

    expect(container).toBeEmptyDOMElement()
  })
})
