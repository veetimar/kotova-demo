import { useState } from 'react'
import requestService from '../services/requests'
import { useNavigate } from 'react-router-dom'
import {
  FormCard,
  FormGroup,
  FormLabel,
  PageHeading,
  PagePanel,
  PrimaryButton,
  TextAreaField,
  TextField,
} from '../styled'

const NewRequest = ({ setRequests }) => {
  const [text, setText] = useState('')
  const [location, setLocation] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async event => {
    event.preventDefault()
    setSubmitting(true)
    const newRequest = await requestService.create({ text, address: location })
    setRequests(requests => [...requests, newRequest])
    setText('')
    setLocation('')
    setSubmitting(false)
    navigate('/')
  }

  return (
    <PagePanel>
      <PageHeading>New Request</PageHeading>
      <FormCard onSubmit={handleSubmit}>
        <FormGroup>
          <FormLabel>
            <TextAreaField
              value={text}
              onChange={event => setText(event.target.value)}
              rows={5}
              cols={40}
              minLength={10}
              required
            />
          </FormLabel>
        </FormGroup>
        <FormGroup>
          <FormLabel>
            location
            <TextField
              value={location}
              onChange={event => setLocation(event.target.value)}
              required
            />
          </FormLabel>
        </FormGroup>
        <PrimaryButton type="submit" disabled={submitting}>
          {submitting ? 'Submitting...' : 'Create request'}
        </PrimaryButton>
      </FormCard>
    </PagePanel>
  )
}

export default NewRequest
