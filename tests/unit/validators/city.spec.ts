import { test } from '@japa/runner'
import { createCityValidator } from '#validators/city'

test.group('City validator', () => {
  test('accepts a valid payload', async ({ assert }) => {
    const data = await createCityValidator.validate({
      name: 'Paris',
      zipcode: '75001',
    })

    assert.deepEqual(data, { name: 'Paris', zipcode: '75001' })
  })

  test('rejects an invalid zipcode', async ({ assert }) => {
    await assert.rejects(() => createCityValidator.validate({ name: 'Paris', zipcode: 'ABC' }))
  })
})
