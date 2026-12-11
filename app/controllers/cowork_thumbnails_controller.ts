import type { HttpContext } from '@adonisjs/core/http'
import app from '@adonisjs/core/services/app'
import { basename } from 'node:path'

export default class CoworkThumbnailsController {
  async show({ params, response }: HttpContext) {
    return response.download(app.makePath('uploads/coworks', basename(params.filename)), true)
  }
}
