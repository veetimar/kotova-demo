import { useState } from 'react'
import requestService from '../services/requests'
import { useNavigate } from 'react-router-dom'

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
    <div>
      <h2>New Request</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            <textarea
              value={text}
              onChange={event => setText(event.target.value)}
              rows={5}
              cols={40}
              minLength={10}
              required
            />
          </label>
        </div>
        <div>
          <label>
            location
            <input
              value={location}
              onChange={event => setLocation(event.target.value)}
              required
            />
          </label>
        </div>
        <button type="submit" disabled={submitting}>
          {submitting ? 'Submitting...' : 'Create request'}
        </button>
      </form>
    </div>
  )
}

export default NewRequest
