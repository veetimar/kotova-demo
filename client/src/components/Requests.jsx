import requestsService from '../services/requests'

const Requests = ({ requests, user, setRequests }) => {
  const handleRemove = async (id) => {
    requestsService.remove(id)
    setRequests(requests.filter(r => r.id !== id))
  }

  return (
    <div className="requests">
      <h2>Requests</h2>
      <ul>
        {requests.map(r => (
          <li key={r.id}>
            <div>
              {r.text}, location: {r.address} {user && user.id === r.user.id && <button onClick={() => {handleRemove(r.id)}}>remove</button>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Requests
