import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import requestService from '../services/requests'
import NewRequest from './NewRequest'

vi.mock('../services/requests', () => ({
  default: {
    create: vi.fn(),
  },
}))

describe('NewRequest component', () => {
  test('renders required request and location fields', () => {
    render(
      <MemoryRouter>
        <NewRequest setRequests={() => {}} />
      </MemoryRouter>,
    )

    const [requestField] = screen.getAllByRole('textbox')
    const locationField = screen.getByLabelText(/location/i)

    expect(requestField).toBeRequired()
    expect(requestField).toHaveAttribute('minLength', '10')
    expect(locationField).toBeRequired()
    expect(screen.getByRole('button', { name: /create request/i })).toBeInTheDocument()
  })

  test('creates a request and adds it to the request list', async () => {
    const newRequest = { id: 2, text: 'Please clean the entrance', address: 'Main street' }
    requestService.create.mockResolvedValue(newRequest)
    const setRequests = vi.fn()

    render(
      <MemoryRouter>
        <NewRequest setRequests={setRequests} />
      </MemoryRouter>,
    )

    fireEvent.change(screen.getAllByRole('textbox')[0], {
      target: { value: 'Please clean the entrance' },
    })
    fireEvent.change(screen.getByLabelText(/location/i), {
      target: { value: 'Main street' },
    })
    fireEvent.click(screen.getByRole('button', { name: /create request/i }))

    await waitFor(() => {
      expect(requestService.create).toHaveBeenCalledWith({
        text: 'Please clean the entrance',
        address: 'Main street',
      })
      expect(setRequests).toHaveBeenCalled()
    })
    expect(setRequests.mock.calls[0][0]([{ id: 1 }])).toEqual([{ id: 1 }, newRequest])
  })
})
