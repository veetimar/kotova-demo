import { useState } from 'react'
import {
  FormCard,
  FormGroup,
  FormLabel,
  PageHeading,
  PagePanel,
  PrimaryButton,
  TextField,
} from '../styled'

const Login = ({ login }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleLoginSubmit = event => {
    event.preventDefault()
    setUsername('')
    setPassword('')
    login(username, password)
  }

  return (
    <PagePanel>
      <PageHeading>Login to the application</PageHeading>
      <FormCard onSubmit={handleLoginSubmit}>
        <FormGroup>
          <FormLabel>
            username
            <TextField value={username} onChange={event => setUsername(event.target.value)} />
          </FormLabel>
        </FormGroup>
        <FormGroup>
          <FormLabel>
            password
            <TextField type="password" value={password} onChange={event => setPassword(event.target.value)} />
          </FormLabel>
        </FormGroup>
        <PrimaryButton type="submit">Login</PrimaryButton>
      </FormCard>
    </PagePanel>
  )
}

export default Login
