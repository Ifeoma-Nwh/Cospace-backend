import type User from '#models/user'
import { BasePolicy } from '@adonisjs/bouncer'
import { type AuthorizerResponse } from '@adonisjs/bouncer/types'
import Roles from '#enums/roles'

export default class CoworkPolicy extends BasePolicy {
  autorizedUser(user: User): AuthorizerResponse {
    return user.roleId === Roles.ADMIN || user.roleId === Roles.MODERATOR
  }
}
