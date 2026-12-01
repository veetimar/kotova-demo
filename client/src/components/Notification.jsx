const Notification = ({ text }) => {
  if (!text) {
    return null
  }

  const style = {
    color: 'gey',
    background: 'lightgrey',
    fontSize: 20,
    borderStyle: 'solid',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
    marginTop: 10,
  }

  return (
    <div className="notification" style={style}>
      {text}
    </div>
  )
}

export default Notification
