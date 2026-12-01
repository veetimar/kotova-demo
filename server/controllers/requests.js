const router = require('express').Router()
const Request = require('../models/request')
const { userExtractor } = require('../utils/middleware')

router.get('/', async (request, response) => {
  const requests = await Request.find({}).populate('user')
  response.json(requests)
})

router.post('/', userExtractor, async (request, response) => {
  const user = request.user
  const newRequest = new Request({ ...request.body, user: user._id })

  const savedRequest = await newRequest.save()
  await savedRequest.populate('user')
  user.requests = user.requests.concat(savedRequest._id)
  await user.save()
  response.status(201).json(savedRequest)
})

router.delete('/:id', userExtractor, async (request, response) => {
  const user = request.user
  const requestObj = await Request.findById(request.params.id)

  if (!requestObj) {
    return response.status(404).end()
  }

  if (user._id.toString() !== requestObj.user.toString()) {
    return response.status(401).json({ error: 'unauthorized' })
  }
  
  await Request.findByIdAndDelete(requestObj._id)
  user.requests = user.requests.filter(r => r._id !== requestObj._id)
  await user.save()
  response.status(204).end()
})

router.post('/decide', userExtractor, async (request, response) => {
  const user = request.user
  if (!user.staff) {
    return response.status(401).json({ error: 'unauthorized' })
  }
  
  const requests = request.body
  // todo: implement decision logic here

module.exports = router
