import { CityFactory } from '#database/factories/city_factory'
import { UserFactory } from '#database/factories/user_factory'
import City from '#models/city'
import { createRoles } from '#tests/helpers/roles'
import testUtils from '@adonisjs/core/services/test_utils'
import { test } from '@japa/runner'

test.group('Cities', (group) => {
  group.each.setup(async () => {
    const rollback = await testUtils.db().wrapInGlobalTransaction()
    await createRoles()
    return rollback
  })

  test('lists cities ordered by name', async ({ client, assert }) => {
    const admin = await UserFactory.apply('admin').create()
    await CityFactory.merge({ createdBy: admin.id, name: 'Paris' }).create()
    await CityFactory.merge({ createdBy: admin.id, name: 'Lyon' }).create()

    const response = await client.get('/api/cities')

    response.assertStatus(200)
    assert.deepEqual(
      response.body().map((city: { name: string }) => city.name),
      ['Lyon', 'Paris']
    )
  })

  test('shows a city', async ({ client }) => {
    const admin = await UserFactory.apply('admin').create()
    const city = await CityFactory.merge({ createdBy: admin.id }).create()

    const response = await client.get(`/api/cities/${city.id}`)

    response.assertStatus(200)
    response.assertBodyContains({ id: city.id, name: city.name })
  })

  test('returns 404 for an unknown city', async ({ client }) => {
    const response = await client.get('/api/cities/999999')

    response.assertNotFound()
  })

  test('rejects city creation for unauthenticated users', async ({ client }) => {
    const response = await client.post('/api/cities').json({
      name: 'Paris',
      zipcode: '75001',
    })

    response.assertUnauthorized()
  })

  test('rejects city creation for regular users', async ({ client }) => {
    const user = await UserFactory.create()

    const response = await client
      .post('/api/cities')
      .loginAs(user)
      .json({ name: 'Paris', zipcode: '75001' })

    response.assertForbidden()
  })

  test('rejects invalid city payload', async ({ client }) => {
    const admin = await UserFactory.apply('admin').create()

    const response = await client
      .post('/api/cities')
      .loginAs(admin)
      .json({ name: 'Paris', zipcode: 'ABC' })

    response.assertUnprocessableEntity()
  })

  test('creates a city as admin', async ({ client }) => {
    const admin = await UserFactory.apply('admin').create()

    const response = await client
      .post('/api/cities')
      .loginAs(admin)
      .json({ name: 'Paris', zipcode: '75001' })

    response.assertStatus(200)
    response.assertBodyContains({
      name: 'Paris',
      zipcode: '75001',
      createdBy: admin.id,
    })
  })

  test('updates a city as moderator', async ({ client }) => {
    const moderator = await UserFactory.apply('moderator').create()
    const city = await CityFactory.merge({ createdBy: moderator.id }).create()

    const response = await client
      .put(`/api/cities/${city.id}`)
      .loginAs(moderator)
      .json({ name: 'Marseille' })

    response.assertStatus(200)
    response.assertBodyContains({
      id: city.id,
      name: 'Marseille',
      updatedBy: moderator.id,
    })
  })

  test('deletes a city as admin', async ({ client, assert }) => {
    const admin = await UserFactory.apply('admin').create()
    const city = await CityFactory.merge({ createdBy: admin.id }).create()

    const response = await client.delete(`/api/cities/${city.id}`).loginAs(admin)

    response.assertStatus(200)
    response.assertBody({ success: true })
    assert.isNull(await City.find(city.id))
  })
})
