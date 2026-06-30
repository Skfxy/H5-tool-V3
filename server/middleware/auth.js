module.exports = app => {
  return async function (ctx, next) {
    const { $helper } = app
    let token = ''

    if (ctx.headers.authorization && ctx.headers.authorization.split(' ')[0] === 'Bearer') {
      token = ctx.headers.authorization.split(' ')[1]
    } else if (ctx.query.accesstoken) {
      token = ctx.query.accesstoken
    } else if (ctx.request.body?.accesstoken) {
      token = ctx.request.body.accesstoken
    }

    let user
    try {
      user = await $helper.checkToken(token)
    } catch (e) {
      ctx.status = 401
      ctx.body = { status: false, body: {}, msg: 'Token 无效，请重新登录', code: 401 }
      return
    }

    if (!user) {
      ctx.status = 401
      ctx.body = { status: false, body: {}, msg: 'Token 无效，请重新登录', code: 401 }
      return
    }

    ctx.userData = user
    app.userData = user
    await next()
  }
}
