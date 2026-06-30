module.exports = app => ({
  async login() {
    const { ctx, $service, $helper } = app
    const { username, password } = ctx.request.body

    try {
      const result = await $service.user.login(username, password)
      $helper.returnBody(true, result, '登录成功!')
    } catch (error) {
      $helper.returnBody(false, {}, error.message)
    }
  },

  async register() {
    const { ctx, $service, $helper } = app
    const { username, password, email } = ctx.request.body

    try {
      const result = await $service.user.register(username, password, email)
      $helper.returnBody(true, result, '注册成功!')
    } catch (error) {
      $helper.returnBody(false, {}, error.message)
    }
  }
})
