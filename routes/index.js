const path = require('path')
const filename = path.basename(__filename)
const db = require('../lib/db')
const logger = require('../lib/log').child({ module: filename })

const mongoStates = {
  0: 'disconnected'
, 1: 'connected'
, 2: 'connecting'
, 3: 'disconnecting'
}

async function indexRoutes(fastify) {
  // Root route
  fastify.get('/', async() => {
    logger.info('Root route accessed')
    return { message: 'Fastify server is running!' }
  })

  // Heartbeat route that returns 200 when server is running
  fastify.get('/heartbeat', async() => {
    logger.info('Heartbeat check requested')
    return { status: 'ok', message: 'Server is running' }
  })

  fastify.get('/health', async(_request, reply) => {
    const mongoState = db.connection.readyState
    const mongoStatus = mongoStates[mongoState] || 'unknown'
    const isHealthy = mongoState === 1

    logger.info({ mongoStatus }, 'Health check requested')

    reply.code(isHealthy ? 200 : 503)

    return {
      status: isHealthy ? 'ok' : 'degraded'
    , app: 'up'
    , mongo: mongoStatus
    }
  })
}

module.exports = indexRoutes
