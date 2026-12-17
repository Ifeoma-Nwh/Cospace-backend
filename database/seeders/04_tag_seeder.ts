import User from '#models/user'
import { BaseSeeder } from '@adonisjs/lucid/seeders'
import { TagFactory } from '#database/factories/tag_factory'

export default class extends BaseSeeder {
  async run() {
    const admin = await User.findByOrFail('email', 'admin@email.com')
    await TagFactory.merge({ createdBy: admin.id }).createMany(10)
  }
}
