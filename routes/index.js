const path = require('path')
const filename = path.basename(__filename)
const logger = require('../lib/log').child({ module: filename })

async function indexRoutes (fastify) {
  // Root route
  fastify.get('/', async () => {
    logger.info('Root route accessed')
    return { message: 'Fastify server is running!' }
  })

  // Heartbeat route that returns 200 when server is running
  fastify.get('/heartbeat', async () => {
    logger.info('Heartbeat check requested')
    return { status: 'ok', message: 'Server is running' }
  })
}

module.exports = indexRoutes
