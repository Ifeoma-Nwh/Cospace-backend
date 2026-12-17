import factory from '@adonisjs/lucid/factories'
import { fakerFR } from '@faker-js/faker'
import City from '#models/city'

export const CityFactory = factory
  .define(City, () => ({
    name: fakerFR.location.city(),
    zipcode: fakerFR.location.zipCode('#####'),
  }))
  .build()
