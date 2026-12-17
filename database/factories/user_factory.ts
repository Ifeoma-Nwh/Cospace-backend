import factory from '@adonisjs/lucid/factories'
import { fakerFR } from '@faker-js/faker'
import User from '#models/user'
import Roles from '#enums/roles'

export const UserFactory = factory
  .define(User, () => ({
    fullName: fakerFR.person.fullName(),
    email: fakerFR.internet.email(),
    password: 'secret',
    roleId: Roles.USER,
  }))
  .state('admin', (user) => {
    user.roleId = Roles.ADMIN
  })
  .state('moderator', (user) => {
    user.roleId = Roles.MODERATOR
  })
  .build()
