const Notification = ({ text }) => {
  if (!text) {
    return null
  }
  return (
    <div className="notification">
      {text}
    </div>
  )
}

export default Notification
