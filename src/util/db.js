const Sequelize = require('sequelize')
const { Umzug, SequelizeStorage } = require('umzug')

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
    await runMigrations()
    console.log('connected to the database')
  } catch (error) {
    console.log('failed to connect to the database')
    return process.exit(1)
  }
}

const migrationConf = {
  migrations: {
    glob: 'src/migrations/*.js'
  },
  storage: new SequelizeStorage({ sequelize, tableName: 'migrations' }),
  context: sequelize.getQueryInterface(),
  logger: console,
}

const runMigrations = async () => {
  const migrator = new Umzug(migrationConf)
  const migrations = await migrator.up()
  console.log('Migrations up to date', {
    files: migrations.map((mig) => mig.name),
  })
}


const rollbackMigrations = async () => {
  await sequelize.authenticate()
  const migrator = new Umzug(migrationConf)
  await migrator.down()
}

const dropDatabase = async () => {
  try {
    await sequelize.sync({ force: true })
  } catch (error) {
    console.log('failed to reset the database')
    return process.exit(1)
  }
}

module.exports = { connectToDatabase, dropDatabase, sequelize, rollbackMigrations }