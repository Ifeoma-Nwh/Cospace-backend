import { UserFactory } from '#database/factories/user_factory'

export function createAdmin() {
  return UserFactory.apply('admin').create()
}

export function createModerator() {
  return UserFactory.apply('moderator').create()
}

export function createUser() {
  return UserFactory.create()
}
