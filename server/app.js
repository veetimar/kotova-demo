const express = require('express')
const mongoose = require('mongoose')
const loginRouter = require('./controllers/login')
const requestsRouter = require('./controllers/requests')
const usersRouter = require('./controllers/users')
const testingRouter = require('./controllers/testing')
const config = require('./utils/config')
const middleware = require('./utils/middleware')

const app = express()

mongoose.connect(config.MONGOURL, { family: 4 })

app.use(express.json())
app.use(middleware.tokenExtractor)
app.use(express.static('../client/dist'))

app.use('/api/login', loginRouter)
app.use('/api/requests', requestsRouter)
app.use('/api/users', usersRouter)

if (process.env.NODE_ENV === 'test') {
  const testingRouter = require('./controllers/testing')
  app.use('/api/testing', testingRouter)
}

app.use(middleware.errorHandler)

module.exports = app
