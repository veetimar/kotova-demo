const assert = require('node:assert/strict')
const { after, before, beforeEach, test } = require('node:test')
const mongoose = require('mongoose')
const request = require('supertest')

const app = require('../app')
const Request = require('../models/request')
const User = require('../models/user')

const registerUser = async (username, password = 'password123', staff = false) => {
  const response = await request(app)
    .post('/api/users')
    .send({ username, password, staff })

  assert.equal(response.status, 201)
  return response.body
}

const login = async (username, password = 'password123') => {
  const response = await request(app)
    .post('/api/login')
    .send({ username, password })

  assert.equal(response.status, 200)
  return response.body
}

before(async () => {
  await mongoose.connection.asPromise()
})

beforeEach(async () => {
  await Request.deleteMany({})
  await User.deleteMany({})
})

after(async () => {
  await mongoose.disconnect()
})

test('rejects short usernames and passwords', async () => {
  const shortUsername = await request(app)
    .post('/api/users')
    .send({ username: 'ab', password: 'password123' })
  const shortPassword = await request(app)
    .post('/api/users')
    .send({ username: 'alice', password: 'ab' })

  assert.equal(shortUsername.status, 400)
  assert.deepEqual(shortUsername.body, { error: 'Illegal username or password' })
  assert.equal(shortPassword.status, 400)
  assert.deepEqual(shortPassword.body, { error: 'Illegal username or password' })
})

test('rejects duplicate usernames', async () => {
  await registerUser('alice')

  const duplicate = await request(app)
    .post('/api/users')
    .send({ username: 'alice', password: 'another-password' })

  assert.equal(duplicate.status, 400)
  assert.deepEqual(duplicate.body, { error: 'username must be unique' })
})

test('logs in with valid credentials and rejects invalid credentials', async () => {
  await registerUser('alice', 'password123', true)

  const loggedIn = await login('alice')
  assert.equal(loggedIn.username, 'alice')
  assert.equal(loggedIn.staff, true)
  assert.ok(loggedIn.token)
  assert.ok(loggedIn.id)

  const wrongPassword = await request(app)
    .post('/api/login')
    .send({ username: 'alice', password: 'incorrect' })
  const unknownUser = await request(app)
    .post('/api/login')
    .send({ username: 'unknown', password: 'password123' })

  assert.equal(wrongPassword.status, 400)
  assert.deepEqual(wrongPassword.body, { error: 'invalid username or password' })
  assert.equal(unknownUser.status, 400)
  assert.deepEqual(unknownUser.body, { error: 'invalid username or password' })
})

test('creates and lists requests for authenticated users', async () => {
  await registerUser('alice')
  const { token } = await login('alice')

  const created = await request(app)
    .post('/api/requests')
    .set('Authorization', `Bearer ${token}`)
    .send({
      text: 'Please clean the kitchen and bathroom',
      address: '12 Main Street',
    })

  assert.equal(created.status, 201)
  assert.equal(created.body.text, 'Please clean the kitchen and bathroom')
  assert.equal(created.body.address, '12 Main Street')
  assert.equal(created.body.user.username, 'alice')
  assert.ok(created.body.id)

  const listed = await request(app).get('/api/requests')
  assert.equal(listed.status, 200)
  assert.equal(listed.body.length, 1)
  assert.equal(listed.body[0].id, created.body.id)
  assert.equal(listed.body[0].user.username, 'alice')

  const users = await request(app).get('/api/users')
  assert.equal(users.status, 200)
  assert.equal(users.body[0].requests[0].id, created.body.id)
})

test('validates new requests and requires a valid bearer token', async () => {
  await registerUser('alice')
  const { token } = await login('alice')

  const missingToken = await request(app)
    .post('/api/requests')
    .send({ text: 'A sufficiently long request', address: '12 Main Street' })
  const invalidToken = await request(app)
    .post('/api/requests')
    .set('Authorization', 'Bearer invalid-token')
    .send({ text: 'A sufficiently long request', address: '12 Main Street' })
  const invalidRequest = await request(app)
    .post('/api/requests')
    .set('Authorization', `Bearer ${token}`)
    .send({ text: 'Too short', address: '12 Main Street' })

  assert.equal(missingToken.status, 401)
  assert.deepEqual(missingToken.body, { error: 'token invalid' })
  assert.equal(invalidToken.status, 401)
  assert.deepEqual(invalidToken.body, { error: 'token invalid' })
  assert.equal(invalidRequest.status, 400)
  assert.match(invalidRequest.body.error, /text/)
})

test('only the request owner can delete a request', async () => {
  await registerUser('alice')
  await registerUser('bob')
  const alice = await login('alice')
  const bob = await login('bob')

  const created = await request(app)
    .post('/api/requests')
    .set('Authorization', `Bearer ${alice.token}`)
    .send({ text: 'Please clean the kitchen', address: '12 Main Street' })

  const forbidden = await request(app)
    .delete(`/api/requests/${created.body.id}`)
    .set('Authorization', `Bearer ${bob.token}`)
  assert.equal(forbidden.status, 401)
  assert.deepEqual(forbidden.body, { error: 'unauthorized' })

  const deleted = await request(app)
    .delete(`/api/requests/${created.body.id}`)
    .set('Authorization', `Bearer ${alice.token}`)
  assert.equal(deleted.status, 204)

  const users = await request(app).get('/api/users')
  assert.deepEqual(users.body.find(user => user.username === 'alice').requests, [])

  const missing = await request(app)
    .delete(`/api/requests/${created.body.id}`)
    .set('Authorization', `Bearer ${alice.token}`)
  assert.equal(missing.status, 404)
})
