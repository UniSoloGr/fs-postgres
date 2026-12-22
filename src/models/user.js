const { Model, DataTypes } = require('sequelize')
const { sequelize } = require('../util/db')

class User extends Model {}
User.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  user: {
    type: DataTypes.TEXT,
    allowNull: false,
    unique: true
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
  }
}, {
  sequelize,
  underscored: true,
  timestamps: true,
  modelName: 'user' 
})

module.exports = User