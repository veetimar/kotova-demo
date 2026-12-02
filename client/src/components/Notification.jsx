import { NotificationBanner } from '../styled'

const Notification = ({ text }) => {
  if (!text) {
    return null
  }

  return (
    <NotificationBanner>
      {text}
    </NotificationBanner>
  )
}

export default Notification
