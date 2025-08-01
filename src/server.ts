import express from 'express'
import payload from 'payload'
import blogRouter from './routes/blog'

require('dotenv').config()
const app = express()
const PORT = process.env.PORT || 3000

// Serve static files
app.use(express.static('src/public'))

// Blog homepage
app.get('/', (_, res) => {
  res.sendFile(__dirname + '/public/index.html')
})

const start = async (): Promise<void> => {
  // Initialize Payload
  await payload.init({
    secret: process.env.PAYLOAD_SECRET || 'fallback-secret',
    express: app,
    onInit: async () => {
      payload.logger.info(`Payload Admin URL: ${payload.getAdminURL()}`)
    },
  })

  // Add your own express routes here
  app.use('/api/blog', blogRouter)
  
  // Individual post route
  app.get('/post/:slug', (_, res) => {
    res.sendFile(__dirname + '/public/post.html')
  })

  app.listen(PORT, async () => {
    payload.logger.info(`Server listening on port ${PORT}`)
  })
}

start()