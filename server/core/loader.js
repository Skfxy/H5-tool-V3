const path = require('path')
const fs = require('fs')
const Router = require('@koa/router')
const mongoose = require('mongoose')

function scanFilesByFolder(dir, cb) {
  const _folder = path.resolve(__dirname, dir)
  if (!getFileStat(_folder)) {
    return
  }
  try {
    const files = fs.readdirSync(_folder)
    files.forEach((file) => {
      const filename = file.replace('.js', '')
      const oFileCnt = require(_folder + '/' + filename)
      cb && cb(filename, oFileCnt)
    })
  } catch (error) {
    console.log('文件自动加载失败...', error)
  }
}

function getFileStat(path) {
  try {
    fs.statSync(path)
    return true
  } catch (err) {
    return false
  }
}

const initConfig = function () {
  let config = {}
  scanFilesByFolder('../config', (filename, content) => {
    config = { ...config, ...content }
  })
  return config
}

const initRouter = function (app) {
  const router = new Router()
  require('../router')({ ...app, router })
  return router
}

const initController = function (app) {
  const controllers = {}
  scanFilesByFolder('../controller', (filename, controller) => {
    controllers[filename] = controller(app)
  })
  return controllers
}

function initService(app) {
  const services = {}
  scanFilesByFolder('../service', (filename, service) => {
    services[filename] = service(app)
  })
  return services
}

function initModel(app) {
  if (app.$config.mongodb) {
    mongoose.connect(app.$config.mongodb.url, app.$config.mongodb.options)
    app.$mongoose = mongoose
    app.$db = mongoose.connection
    app.$db.on('error', console.error.bind(console, 'MongoDB 连接错误:'))
    app.$db.once('open', () => {
      console.log('MongoDB 连接成功')
    })
  }
  const model = {}
  scanFilesByFolder('../model', (filename, modelConfig) => {
    model[filename] = modelConfig({ ...app, mongoose })
  })
  return model
}

function initMiddleware(app) {
  const middleware = {}
  scanFilesByFolder('../middleware', (filename, middlewareConf) => {
    middleware[filename] = middlewareConf(app)
  })
  if (app.$config.middleware && Array.isArray(app.$config.middleware)) {
    app.$config.middleware.forEach(mid => {
      if (middleware[mid]) {
        app.$app.use(middleware[mid])
      }
    })
  }
  return middleware
}

function initExtend(app) {
  scanFilesByFolder('../extend', (filename, extendFn) => {
    app['$' + filename] = Object.assign(app['$' + filename] || {}, extendFn(app))
  })
}

function initSchedule() {
  const schedule = require('node-schedule')
  scanFilesByFolder('../schedule', (filename, scheduleConf) => {
    schedule.scheduleJob(scheduleConf.interval, scheduleConf.handler)
  })
}

module.exports = {
  initConfig,
  initController,
  initService,
  initRouter,
  initModel,
  initMiddleware,
  initExtend,
  initSchedule
}
