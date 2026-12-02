import { useState, useEffect } from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import requestService from './services/requests'
import loginService from './services/login'
import Requests from './components/Requests'
import NewRequest from './components/NewRequest'
import Login from './components/Login'
import Notification from './components/Notification'

function App() {
  const [user, setUser] = useState(null)
  const [requests, setRequests] = useState([])
  const [notification, setNotification] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    requestService.getAll().then(requests => setRequests(requests))
  }, [])

  useEffect(() => {
    let user = window.localStorage.getItem('user')
    if (user) {
      user = JSON.parse(user)
      setUser(user)
      requestService.setToken(user.token)
    }
  }, [])

  const handleLogin = async (username, password) => {
    let user
    try {
      user = await loginService.login({ username, password })
    } catch {
      notify('Wrong login credentials')
      return
    }
    setUser(user)
    window.localStorage.setItem('user', JSON.stringify(user))
    requestService.setToken(user.token)
    notify('Login succesful')
    navigate('/')
  }

  const handleLogout = () => {
    setUser(null)
    window.localStorage.removeItem('user')
    requestService.setToken('')
    notify('Logout succesful')
    navigate('/')
  }

  const notify = message => {
    setNotification(message)
    setTimeout(() => setNotification(''), 5000)
  }

  const margin = {
    margin: 5
  }

  return (
    <div>
      <div className="navigation">
        <Link to='/' style={margin}>Home</Link>
        {!user && <Link to='/login' style={margin}>Login</Link>}
        {user && !user.staff && <Link to='/new_request' style={margin}>Request cleaning</Link>}
        {user && <button type='button' onClick={handleLogout} style={margin}>Logout</button>}
      </div>
      <Notification text={notification} />
      {user && user.staff && <p>Logged in as staff</p>}
      {user && !user.staff && <p>Logged in as customer</p>}
      <Routes>
        <Route path='/' element={<Requests requests={requests} user={user} setRequests={setRequests} notify={notify} />} />
        <Route path='new_request' element={<NewRequest setRequests={setRequests} />} />
        <Route path='/login' element={<Login login={handleLogin} />} />
      </Routes>
    </div>
  )
}

export default App
