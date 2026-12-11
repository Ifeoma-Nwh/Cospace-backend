import Roles from '#enums/roles'
import type User from '#models/user'
import { BasePolicy } from '@adonisjs/bouncer'
import { type AuthorizerResponse } from '@adonisjs/bouncer/types'

export default class UserPolicy extends BasePolicy {
  isAdmin(user: User): AuthorizerResponse {
    return user.roleId === Roles.ADMIN
  }
}
