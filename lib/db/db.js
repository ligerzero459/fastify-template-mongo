const path = require('path')
const filename = path.basename(__filename)
const envs = require('../envs')
const logger = require('../log').child({ module: filename })
const mongoose = require('mongoose')

const MONGO_URL = envs.get('MONGO_URL')

mongoose.Promise = global.Promise

const connection = mongoose.createConnection(MONGO_URL, {
  useNewUrlParser: true
, useUnifiedTopology: true
, tlsInsecure: true
, authSource: 'admin'
})

connection.on('connected', () => {
  logger.info('MongoDB connected')
})

connection.on('disconnected', () => {
  logger.warn('MongoDB disconnected')
})

connection.on('error', (err) => {
  logger.error({ err }, 'MongoDB error')
})

module.exports = connection
