import factory from '@adonisjs/lucid/factories'
import { fakerFR } from '@faker-js/faker'
import Cowork from '#models/cowork'

export const CoworkFactory = factory
  .define(Cowork, () => ({
    name: fakerFR.company.name(),
    address: fakerFR.location.streetAddress(),
    description: fakerFR.lorem.sentences(2),
    timetable: fakerFR.helpers.arrayElement([
      'Lun. - Ven. 8:00 - 19:00',
      'Lun. - Sam. 9:00 - 18:00',
      '24h/24',
    ]),
    phoneNumber: fakerFR.phone.number({ style: 'national' }),
    dailyPrice: fakerFR.number.float({ min: 15, max: 30, fractionDigits: 2 }),
    monthlyPrice: fakerFR.number.float({ min: 35, max: 60, fractionDigits: 2 }),
    websiteUrl: fakerFR.internet.url(),
  }))
  .build()
