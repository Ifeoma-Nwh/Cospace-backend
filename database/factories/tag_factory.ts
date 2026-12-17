import factory from '@adonisjs/lucid/factories'
import Tag from '#models/tag'

export const TagFactory = factory
  .define(Tag, ({ faker }) => ({
    name: faker.helpers.arrayElement([
      'Wi-Fi',
      'Mobilier',
      'Espace partagé',
      'Machine à café',
      'Espaces détente',
      'Salles de réunion',
      'Services sur place',
      'Parking',
      'Imprimante',
      'Coin cuisine',
    ]),
  }))
  .build()
