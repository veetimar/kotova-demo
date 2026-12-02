import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import requestsService from '../services/requests'
import Requests from './Requests'

vi.mock('../services/requests', () => ({
  default: {
    remove: vi.fn(),
    decide: vi.fn(),
  },
}))

const request = {
  id: 1,
  text: 'Clean the entrance',
  address: 'Main street',
  user: { id: 2 },
}

describe('Requests component', () => {
  test('renders requests and only allows the owner to remove their request', () => {
    const { rerender } = render(
      <Requests requests={[request]} user={{ id: 3 }} setRequests={() => {}} notify={() => {}} />,
    )

    expect(screen.getByText('Clean the entrance')).toBeInTheDocument()
    expect(screen.getByText('location: Main street')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /remove/i })).not.toBeInTheDocument()

    rerender(
      <Requests requests={[request]} user={{ id: 2 }} setRequests={() => {}} notify={() => {}} />,
    )

    expect(screen.getByRole('button', { name: /remove/i })).toBeInTheDocument()
  })

  test('removes a request and updates the list', async () => {
    const setRequests = vi.fn()
    render(
      <Requests requests={[request]} user={{ id: 2 }} setRequests={setRequests} notify={() => {}} />,
    )

    fireEvent.click(screen.getByRole('button', { name: /remove/i }))

    await waitFor(() => {
      expect(requestsService.remove).toHaveBeenCalledWith(request.id)
      expect(setRequests).toHaveBeenCalledWith([])
    })
  })

  test('shows a staff decision and reports decision failures', async () => {
    requestsService.decide.mockResolvedValueOnce('Clean the entrance first')
    const notify = vi.fn()
    const props = { requests: [request], user: { id: 4, staff: true }, setRequests: vi.fn(), notify }
    const { rerender } = render(<Requests {...props} />)

    fireEvent.click(screen.getByRole('button', { name: /help me with deciding/i }))

    expect(await screen.findByText('Decision: Clean the entrance first')).toBeInTheDocument()
    expect(requestsService.decide).toHaveBeenCalledWith([request])

    requestsService.decide.mockRejectedValueOnce(new Error('Request failed'))
    rerender(<Requests {...props} />)
    fireEvent.click(screen.getByRole('button', { name: /help me with deciding/i }))

    await waitFor(() => {
      expect(notify).toHaveBeenCalledWith('OpenAI request failed')
    })
  })
})
