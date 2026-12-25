const { DataTypes, QueryInterface } = require('sequelize')

module.exports = {
  up: async ({ context: QueryInterface }) => {
    await QueryInterface.createTable('users', {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      name: {
        type: DataTypes.TEXT,
        allowNull: false
      },
      username: {
        type: DataTypes.TEXT,
        allowNull: false,
        unique: {
          args: true,
          msg: 'username is already taken'
        },
        validate: {
          isEmail: {
            msg: 'username must be a valid email address'
          } 
        }
      },
      password: {
        type: DataTypes.TEXT
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false
      },
    })
    await QueryInterface.createTable('blogs', {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      author: {
        type: DataTypes.TEXT,
      },
      url: {
        type: DataTypes.TEXT,
        allowNull: false
      },
      title: {
        type: DataTypes.TEXT,
        allowNull: false
      },
      likes: {
        type: DataTypes.INTEGER,
        defaultValue: 0
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false
      },
    })
  }, down: async ({ context: QueryInterface }) => {
    await QueryInterface.dropTable('blogs')
    await QueryInterface.dropTable('users')
  }
}