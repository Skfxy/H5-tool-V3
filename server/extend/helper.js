const fs = require('fs')
const path = require('path')
const crypto = require('crypto')
const jwt = require('jsonwebtoken')

module.exports = app => ({
  returnBody(status = true, body = {}, msg = 'success', code = 200) {
    const { ctx } = app
    ctx.status = code
    ctx.body = {
      status: status,
      body: body,
      msg,
      code: code
    }
  },

  async createToken(data) {
    const { $config } = app
    return jwt.sign(data, $config.jwt.secret, { expiresIn: '30d' })
  },

  async checkToken(token) {
    const { $config } = app
    return jwt.verify(token, $config.jwt.secret)
  },

  async createPassword(password) {
    const { $config } = app
    const hmac = crypto.createHash('sha256')
    hmac.update(password.toString() + $config.crypto.secret)
    return hmac.digest('hex')
  },

  async checkPassword(password, hash_password) {
    password = await this.createPassword(password)
    return password === hash_password
  },

  async dirExists(dir) {
    const isExists = await getStat(dir)
    if (isExists && isExists.isDirectory()) {
      return true
    } else if (isExists) {
      return false
    }
    const tempDir = path.parse(dir).dir
    const status = await this.dirExists(tempDir)
    let mkdirStatus
    if (status) {
      mkdirStatus = await mkdir(dir)
    }
    return mkdirStatus
  }
})

function getStat(path) {
  return new Promise((resolve) => {
    fs.stat(path, (err, stats) => {
      if (err) {
        resolve(false)
      } else {
        resolve(stats)
      }
    })
  })
}

function mkdir(dir) {
  return new Promise((resolve) => {
    fs.mkdir(dir, { recursive: true }, err => {
      if (err) {
        resolve(false)
      } else {
        resolve(true)
      }
    })
  })
}
