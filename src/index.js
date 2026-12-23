const express = require('express')
const app = express()

const { PORT } = require('./util/config')
const { connectToDatabase, dropDatabase } = require('./util/db')

const loginRouter = require('./controllers/login')
const blogsRouter = require('./controllers/blogs')
const usersRouter = require('./controllers/users')
const authorsRouter = require('./controllers/authors')

app.use(express.json())

app.use('/api/login', loginRouter)
app.use('/api/blogs', blogsRouter)
app.use('/api/users', usersRouter)
app.use('/api/authors', authorsRouter)

app.get('/', async (req, res) => {
  res.status(200).end()
})

app.post('/api/reset', async (req, res) => {
  await dropDatabase()
  res.status(200).end()
})

const errorHandler = (error, request, response, next) => {
  console.log(error.message)

  if (error.name === "SequelizeDatabaseError") {
    return response.status(400).send({ error: 'malformatted id or invalid data type'})
  }

  if (error.name === "SequelizeValidationError") {
    return response.status(400).send({ error: error.errors.map(e => e.message) })
  }

  next(error)
}

app.use(errorHandler)

const start = async () => {
  await connectToDatabase()
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
}

start()