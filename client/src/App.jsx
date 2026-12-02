import { useState, useEffect } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import requestService from './services/requests'
import loginService from './services/login'
import Requests from './components/Requests'
import NewRequest from './components/NewRequest'
import Login from './components/Login'
import Notification from './components/Notification'
import {
  AppShell,
  MainContent,
  NavButton,
  Navigation,
  NavLink,
  StatusText,
  ThemeToggle,
} from './styled'

function App() {
  const [user, setUser] = useState(null)
  const [requests, setRequests] = useState([])
  const [notification, setNotification] = useState('')
  const [darkMode, setDarkMode] = useState(false)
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

  return (
    <AppShell data-theme={darkMode ? 'dark' : 'light'}>
      <Navigation>
        <NavLink to='/'>Home</NavLink>
        {!user && <NavLink to='/login'>Login</NavLink>}
        {user && !user.staff && <NavLink to='/new_request'>Request cleaning</NavLink>}
        {user && <NavButton type='button' onClick={handleLogout}>Logout</NavButton>}
        <ThemeToggle
          type="button"
          onClick={() => setDarkMode(mode => !mode)}
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-pressed={darkMode}
        >
          <span aria-hidden="true">{darkMode ? '☼' : '☾'}</span>
        </ThemeToggle>
      </Navigation>
      <Notification text={notification} />
      <MainContent>
        {user && user.staff && <StatusText>Logged in as staff</StatusText>}
        {user && !user.staff && <StatusText>Logged in as customer</StatusText>}
        <Routes>
          <Route path='/' element={<Requests requests={requests} user={user} setRequests={setRequests} notify={notify} />} />
          <Route path='new_request' element={<NewRequest setRequests={setRequests} />} />
          <Route path='/login' element={<Login login={handleLogin} />} />
        </Routes>
      </MainContent>
    </AppShell>
  )
}

export default App
