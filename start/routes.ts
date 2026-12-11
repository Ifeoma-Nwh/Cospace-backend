/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'
const CoworkThumbnailsController = () => import('#controllers/cowork_thumbnails_controller')
const AvatarsController = () => import('#controllers/avatars_controller')
const ProfilesController = () => import('#controllers/profiles_controller')
const CitiesController = () => import('#controllers/cities_controller')
const RolesController = () => import('#controllers/roles_controller')
const UsersController = () => import('#controllers/users_controller')
const CoworksController = () => import('#controllers/coworks_controller')
const TagsController = () => import('#controllers/tags_controller')
const AuthController = () => import('#controllers/auth_controller')

router
  .group(() => {
    router
      .group(() => {
        router.post('/register', [AuthController, 'register']).as('register')
        router.post('/login', [AuthController, 'login']).as('login')
        router.delete('/logout', [AuthController, 'logout']).as('logout').use(middleware.auth())
        router.get('/me', [AuthController, 'me']).as('me').use(middleware.auth())
      })
      .prefix('/auth')
      .as('auth')

    router
      .group(() => {
        router.get('/profile/:id', [ProfilesController, 'show']).as('show')
        router.put('/profiles', [ProfilesController, 'update']).as('update')
      })
      .as('profiles')
      .use(middleware.auth())

    router.get('/uploads/avatars/:filename', [AvatarsController, 'show']).as('avatars.show')

    router
      .resource('cities', CitiesController)
      .apiOnly()
      .use(['store', 'update', 'destroy'], middleware.auth())

    router
      .resource('coworks', CoworksController)
      .apiOnly()
      .use(['store', 'update', 'destroy'], middleware.auth())

    router
      .get('/uploads/coworks/:filename', [CoworkThumbnailsController, 'show'])
      .as('uploads.cowork-thumbnails.show')

    router
      .resource('tags', TagsController)
      .apiOnly()
      .use(['store', 'update', 'destroy'], middleware.auth())

    router
      .group(() => {
        router.get('/users', [UsersController, 'index']).as('index')
        router.get('/users/:id', [UsersController, 'show']).as('show')
      })
      .as('users')
      .use(middleware.auth())

    router
      .group(() => {
        router.get('/roles', [RolesController, 'index']).as('index')
      })
      .as('roles')
      .use(middleware.auth())
  })
  .prefix('/api')
  .as('api')
