// @ts-check
import { test, expect } from '@playwright/test'

const password = 'e2e-password'

test.beforeEach(async ({ request }) => {
  const response = await request.post('/api/testing/reset')
  expect(response.status()).toBe(204)
})

const createUser = async (api, username, staff = false) => {
  const response = await api.post('/api/users', {
    data: { username, password, staff },
  })

  expect(response.status()).toBe(201)
}

const loginThroughUi = async (page, username) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Login' }).click()
  await page.getByLabel('username').fill(username)
  await page.getByLabel('password').fill(password)
  await page.getByRole('button', { name: 'Login', exact: true }).click()
}

test('customers can log in, create a request, and remove it', async ({ page, request }) => {
  const username = 'e2e-customer'
  const requestText = 'Please clean the kitchen and bathroom'
  const address = '12 Test Street'
  await createUser(request, username)

  await loginThroughUi(page, username)
  await expect(page.getByText('Logged in as customer')).toBeVisible()

  await page.getByRole('link', { name: 'Request cleaning' }).click()
  await page.locator('textarea').fill(requestText)
  await page.getByLabel('location').fill(address)
  await page.getByRole('button', { name: 'Create request' }).click()

  await expect(page).toHaveURL('/')
  await expect(page.getByText(requestText)).toBeVisible()
  await expect(page.getByText(`location: ${address}`)).toBeVisible()
  await expect(page.getByRole('button', { name: 'remove' })).toBeVisible()

  const deleteResponse = page.waitForResponse(response =>
    response.url().includes('/api/requests/') &&
    response.request().method() === 'DELETE',
  )
  await page.getByRole('button', { name: 'remove' }).click()
  expect((await deleteResponse).status()).toBe(204)
  await expect(page.getByText(requestText)).toHaveCount(0)

  await page.reload()
  await expect(page.getByText(requestText)).toHaveCount(0)
  await page.getByRole('button', { name: 'Logout' }).click()
  await expect(page.getByText('Logged in as customer')).toHaveCount(0)
  await expect(page.getByRole('link', { name: 'Login' })).toBeVisible()
})

const seedStaffQueue = async api => {
  const customerName = 'e2e-request-customer'
  const staffName = 'e2e-staff'
  const requestText = 'Please clean the office and reception area'
  const address = '34 Test Avenue'

  await createUser(api, customerName)
  const customerLogin = await api.post('/api/login', {
    data: { username: customerName, password },
  })
  expect(customerLogin.status()).toBe(200)
  const { token } = await customerLogin.json()

  const createdRequest = await api.post('/api/requests', {
    data: { text: requestText, address },
    headers: { Authorization: `Bearer ${token}` },
  })
  expect(createdRequest.status()).toBe(201)
  await createUser(api, staffName, true)

  return { staffName, requestText, address }
}

test('staff can view the request queue', async ({ page, request }) => {
  const { staffName, requestText, address } = await seedStaffQueue(request)

  await loginThroughUi(page, staffName)
  await expect(page.getByText('Logged in as staff')).toBeVisible()
  await expect(page.getByText(requestText)).toBeVisible()
  await expect(page.getByText(`location: ${address}`)).toBeVisible()
  await expect(page.getByRole('link', { name: 'Request cleaning' })).toHaveCount(0)
  const helpButton = page.getByRole('button', {
    name: 'Help me with deciding which one to address next',
  })
  await expect(helpButton).toBeVisible()
})

test('staff can request a suggested decision', async ({ page, request }) => {
  const { staffName, requestText, address } = await seedStaffQueue(request)
  await loginThroughUi(page, staffName)

  const decision = 'Prioritize the office and reception area.'
  await page.route('**/api/requests/decide', route =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(decision),
    }),
  )

  const decisionRequestPromise = page.waitForRequest(
    request => request.url().endsWith('/api/requests/decide') && request.method() === 'POST',
  )
  const helpButton = page.getByRole('button', {
    name: 'Help me with deciding which one to address next',
  })
  await helpButton.click()
  const decisionRequest = await decisionRequestPromise

  expect(decisionRequest.postDataJSON()).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ text: requestText, address }),
    ]),
  )
  await expect(page.getByText(`Decision: ${decision}`)).toBeVisible()
})

test('staff are notified when the decision API fails', async ({ page, request }) => {
  const { staffName } = await seedStaffQueue(request)
  await loginThroughUi(page, staffName)

  await page.route('**/api/requests/decide', route =>
    route.fulfill({
      status: 502,
      contentType: 'application/json',
      body: JSON.stringify({ error: 'OpenAI request failed' }),
    }),
  )

  const decisionResponsePromise = page.waitForResponse(
    response =>
      response.url().endsWith('/api/requests/decide') &&
      response.request().method() === 'POST',
  )
  const helpButton = page.getByRole('button', {
    name: 'Help me with deciding which one to address next',
  })
  await helpButton.click()

  expect((await decisionResponsePromise).status()).toBe(502)
  await expect(page.getByText('OpenAI request failed')).toBeVisible()
  await expect(helpButton).toBeEnabled()
})
