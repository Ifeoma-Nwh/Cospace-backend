import type { HttpContext } from '@adonisjs/core/http'
import app from '@adonisjs/core/services/app'
import { basename } from 'node:path'

export default class AvatarsController {
  async show({ response, params }: HttpContext) {
    return response.download(app.makePath('uploads/avatars', basename(params.filename)), true)
  }
}
