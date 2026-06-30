module.exports = app => ({
  async getUserInfo() {
    const { ctx, $service, $helper } = app
    const userId = ctx.userData._id

    try {
      const result = await $service.user.getUserInfo(userId)
      $helper.returnBody(true, result, '获取成功')
    } catch (error) {
      $helper.returnBody(false, {}, error.message, 404)
    }
  },

  async updateUserName() {
    const { ctx, $service, $helper } = app
    const userId = ctx.userData._id
    const { name } = ctx.request.body

    try {
      const result = await $service.user.updateUserName(userId, name)
      $helper.returnBody(true, result, '更新成功')
    } catch (error) {
      $helper.returnBody(false, {}, error.message)
    }
  },

  async updateUserPass() {
    const { ctx, $service, $helper } = app
    const userId = ctx.userData._id
    const { oldPassword, newPassword } = ctx.request.body

    try {
      const result = await $service.user.updateUserPass(userId, oldPassword, newPassword)
      $helper.returnBody(true, result, '密码更新成功')
    } catch (error) {
      $helper.returnBody(false, {}, error.message)
    }
  }
})
