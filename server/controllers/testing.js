const router = require('express').Router()
const Request = require('../models/request')
const User = require('../models/user')

router.post('/reset', async (request, response) => {
  await Request.deleteMany({})
  await User.deleteMany({})

  response.status(204).end()
})

module.exports = router
