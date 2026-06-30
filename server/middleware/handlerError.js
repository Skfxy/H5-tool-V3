module.exports = app => {
  return async function (ctx, next) {
    try {
      await next()
    } catch (err) {
      console.error(err)
      const status = err.status || 500
      const error = status === 500 ? '网络错误' : err.message

      ctx.status = status
      ctx.body = {
        msg: error,
        status: false,
        body: {},
        code: status
      }
    }
  }
}
