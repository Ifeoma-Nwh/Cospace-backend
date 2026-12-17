import Role from '#models/role'
import Roles from '#enums/roles'

export async function createRoles() {
  await Role.createMany([
    { id: Roles.USER, name: 'User' },
    { id: Roles.MODERATOR, name: 'Moderator' },
    { id: Roles.ADMIN, name: 'Administrator' },
  ])
}
