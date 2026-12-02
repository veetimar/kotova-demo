import requestsService from '../services/requests'
import { useState } from 'react'
import {
  DecisionText,
  PageHeading,
  RequestAside,
  RemoveButton,
  RequestCard,
  RequestDescription,
  RequestLocation,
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
            <RequestDescription>{r.text}</RequestDescription>
            <RequestAside>
              <RequestLocation>location: {r.address}</RequestLocation>
              {user && ((user.id === r.user.id) || user.staff) && <RemoveButton onClick={() => {handleRemove(r.id)}}>remove</RemoveButton>}
            </RequestAside>
          </RequestCard>
        ))}
      </RequestList>
      {user && user.staff && <StaffActionButton onClick={handleHelp} disabled={submitting}>{submitting ? 'Thinking...' : 'Help me with deciding which one to address next'}</StaffActionButton>}
      {decision && <DecisionText>Decision: {decision}</DecisionText>}
    </RequestsPanel>
  )
}

export default Requests
