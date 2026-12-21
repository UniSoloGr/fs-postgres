const { connectToDatabase, sequelize } = require('./util/db')
const { Blog } = require('./models')

const entries = [
  {
    author: 'Martin Fowler',
    url: 'https://martinfowler.com/articles/patterns-of-distributed-systems/',
    title: 'Patterns of Distributed Systems',
    likes: 10
  },
  {
    author: 'Dan Abramov',
    url: 'https://overreacted.io/a-complete-guide-to-useeffect/',
    title: 'A Complete Guide to useEffect',
    likes: 5
  }
]

const seed = async () => {
  try {
    await connectToDatabase()
    await Blog.sync()
    const created = await Blog.bulkCreate(entries)
    console.log(`Added ${created.length} entries to the database:`)
    created.forEach((blog) => console.log(`- [${blog.id}] ${blog.title} by ${blog.author}`))
  } catch (error) {
    console.error('Failed to seed database:', error)
    process.exitCode = 1
  } finally {
    await sequelize.close()
  }
}

seed()
