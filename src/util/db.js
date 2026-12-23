const Sequelize = require('sequelize')
const { DATABASE_URL } = require('./config')

const dbUrl = process.env.TESTING === 'true'
  ? process.env.TEST_DATABASE_URL 
  : process.env.DATABASE_URL 

const sequelize = new Sequelize(dbUrl, {
  dialect: 'postgres',
  dialectOptions: {},
  logging: false
})

const connectToDatabase = async () => {
  try {
    await sequelize.authenticate()
    console.log('connected to the database')
  } catch (error) {
    console.log('failed to connect to the database')
    return process.exit(1)
  }
  return null
}

const dropDatabase = async () => {
  try {
    await sequelize.sync({ force: true })
  } catch (error) {
    console.log('failed to reset the database')
    return process.exit(1)
  }
}

module.exports = { connectToDatabase, dropDatabase, sequelize }