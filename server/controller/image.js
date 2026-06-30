module.exports = app => ({
  async getMyImages() {
    const { ctx, $service, $helper } = app
    const userId = ctx.userData._id

    try {
      const result = await $service.image.getMyImages(userId, ctx.query)
      $helper.returnBody(true, result, '获取成功')
    } catch (error) {
      $helper.returnBody(false, {}, error.message)
    }
  },

  async uploadImage() {
    const { ctx, $service, $helper } = app
    const userId = ctx.userData._id
    const file = ctx.request.files?.file

    try {
      const result = await $service.image.uploadImage(userId, file)
      $helper.returnBody(true, result, '上传成功')
    } catch (error) {
      $helper.returnBody(false, {}, error.message)
    }
  },

  async deleteImage() {
    const { ctx, $service, $helper } = app
    const { id } = ctx.request.body

    try {
      const result = await $service.image.deleteImage(id)
      $helper.returnBody(true, result, '删除成功')
    } catch (error) {
      $helper.returnBody(false, {}, error.message)
    }
  }
})
