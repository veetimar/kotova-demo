import requestsService from '../services/requests'
import { useState } from 'react'

const Requests = ({ requests, user, setRequests, notify }) => {
  const [submitting, setSubmitting] = useState(false)
  const [decision, setDecision] = useState('')
  const handleRemove = async (id) => {
    requestsService.remove(id)
    setRequests(requests.filter(r => r.id !== id))
  }

  const handleHelp = async () => {
    setSubmitting(true)
    try {
      const result = await requestsService.decide(requests)
      setDecision(result)
    } catch {
      notify('OpenAI request failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="requests">
      <h2>Requests</h2>
      <ol>
        {requests.map(r => (
          <li key={r.id}>
            <div>
              {r.text}, location: {r.address} {user && ((user.id === r.user.id) || user.staff) && <button onClick={() => {handleRemove(r.id)}}>remove</button>}
            </div>
          </li>
        ))}
      </ol>
      {user && user.staff && <button onClick={handleHelp} disabled={submitting}>{submitting ? 'Thinking...' : 'Help me with deciding which one to address next'}</button>}
      {decision && <p>Decision: {decision}</p>}
    </div>
  )
}

export default Requests
