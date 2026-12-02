import requestsService from '../services/requests'
import { useState } from 'react'
import {
  DecisionText,
  PageHeading,
  RemoveButton,
  RequestCard,
  RequestList,
  RequestsPanel,
  StaffActionButton,
} from '../styled'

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
    <RequestsPanel>
      <PageHeading>Requests</PageHeading>
      <RequestList>
        {requests.map(r => (
          <RequestCard key={r.id}>
            <div>
              {r.text}, location: {r.address} {user && ((user.id === r.user.id) || user.staff) && <RemoveButton onClick={() => {handleRemove(r.id)}}>remove</RemoveButton>}
            </div>
          </RequestCard>
        ))}
      </RequestList>
      {user && user.staff && <StaffActionButton onClick={handleHelp} disabled={submitting}>{submitting ? 'Thinking...' : 'Help me with deciding which one to address next'}</StaffActionButton>}
      {decision && <DecisionText>Decision: {decision}</DecisionText>}
    </RequestsPanel>
  )
}

export default Requests
