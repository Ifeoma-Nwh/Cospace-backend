import City from '#models/city'
import Tag from '#models/tag'
import User from '#models/user'
import { fakerFR as faker } from '@faker-js/faker'
import { BaseSeeder } from '@adonisjs/lucid/seeders'
import { CoworkFactory } from '#database/factories/cowork_factory'

export default class extends BaseSeeder {
  async run() {
    const admin = await User.findByOrFail('email', 'admin@email.com')
    const cities = await City.all()
    const tags = await Tag.all()

    for (const city of cities) {
      const count = faker.number.int({ min: 1, max: 3 })
      const coworks = await CoworkFactory.merge({
        cityId: city.id,
        createdBy: admin.id,
      }).createMany(count)

      for (const cowork of coworks) {
        const selectedTags = faker.helpers.arrayElements(tags, { min: 2, max: 5 })
        const selectedTagIds = selectedTags.map((tag) => tag.id)
        await cowork.related('coworkTags').sync(selectedTagIds)
      }
    }
  }
}
