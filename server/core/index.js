const path = require('path')
const Koa = require('koa')
const { initConfig, initController, initService, initModel, initRouter, initMiddleware, initExtend, initSchedule } = require('./loader')

class Application {
  constructor() {
    this.$app = new Koa()
    this.initDefaultMiddleware()

    this.$config = initConfig(this)
    this.$controller = initController(this)
    this.$service = initService(this)
    this.$middleware = initMiddleware(this)
    this.$model = initModel(this)
    this.$router = initRouter(this)

    initExtend(this)
    initSchedule(this)

    this.$app.use(async (ctx, next) => {
      this.ctx = ctx
      await next()
    })
    this.$app.use(this.$router.routes())
    this.$app.use(this.$router.allowedMethods())
  }

  initDefaultMiddleware() {
    const koaStatic = require('koa-static')
    const koaBody = require('koa-body')
    const cors = require('@koa/cors')

    this.$app.use(cors({
      origin: '*',
      allowMethods: ['GET', 'POST', 'DELETE', 'PUT', 'OPTIONS'],
      allowHeaders: ['Content-Type', 'Authorization', 'Accept']
    }))

    this.$app.use(koaStatic(path.resolve(__dirname, '../public'), {
      gzip: true,
      setHeaders: function (res) {
        res.setHeader('Access-Control-Allow-Origin', '*')
      }
    }))

    this.$app.use(koaBody({
      multipart: true,
      formidable: {
        maxFileSize: 3000 * 1024 * 1024
      }
    }))
  }

  start(port) {
    this.$app.listen(port, () => {
      console.log(`server is starting on http://localhost:${port} ........!`)
    })
  }
}

module.exports = Application
