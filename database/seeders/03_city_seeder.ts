import User from '#models/user'
import { BaseSeeder } from '@adonisjs/lucid/seeders'
import { CityFactory } from '#database/factories/city_factory'

export default class extends BaseSeeder {
  async run() {
    const admin = await User.findByOrFail('email', 'admin@email.com')
    await CityFactory.merge({ createdBy: admin.id }).createMany(15)
  }
}
