module.exports = app => ({
  async myPages() {
    const { ctx, $service, $helper } = app
    const userId = ctx.userData._id

    try {
      const result = await $service.page.getMyPages(userId, ctx.query)
      $helper.returnBody(true, result, '获取成功')
    } catch (error) {
      $helper.returnBody(false, {}, error.message)
    }
  },

  async pageDetail() {
    const { ctx, $service, $helper } = app
    const { id } = ctx.params

    try {
      const result = await $service.page.getPageDetail(id)
      $helper.returnBody(true, result, '获取成功')
    } catch (error) {
      $helper.returnBody(false, {}, error.message, 404)
    }
  },

  async createOrUpdate() {
    const { ctx, $service, $helper } = app
    const userId = ctx.userData._id

    try {
      const result = await $service.page.createOrUpdate(userId, ctx.request.body)
      $helper.returnBody(true, result, '操作成功')
    } catch (error) {
      $helper.returnBody(false, {}, error.message)
    }
  },

  async deletePage() {
    const { ctx, $service, $helper } = app
    const { id } = ctx.request.body

    try {
      const result = await $service.page.deletePage(id)
      $helper.returnBody(true, result, '删除成功')
    } catch (error) {
      $helper.returnBody(false, {}, error.message)
    }
  },

  async copyPage() {
    const { ctx, $service, $helper } = app
    const userId = ctx.userData._id
    const { id } = ctx.request.body

    try {
      const result = await $service.page.copyPage(userId, id)
      $helper.returnBody(true, result, '复制成功')
    } catch (error) {
      $helper.returnBody(false, {}, error.message, 404)
    }
  },

  async publish() {
    const { ctx, $service, $helper } = app
    const { id, isPublish } = ctx.request.body

    try {
      const result = await $service.page.publish(id, isPublish)
      $helper.returnBody(true, result, isPublish ? '发布成功' : '已取消发布')
    } catch (error) {
      $helper.returnBody(false, {}, error.message)
    }
  },

  async getPublishTemplates() {
    const { ctx, $service, $helper } = app

    try {
      const result = await $service.page.getPublishTemplates(ctx.query)
      $helper.returnBody(true, result, '获取成功')
    } catch (error) {
      $helper.returnBody(false, {}, error.message)
    }
  },

  async getMyTemplates() {
    const { ctx, $service, $helper } = app
    const userId = ctx.userData._id

    try {
      const result = await $service.page.getMyTemplates(userId, ctx.query)
      $helper.returnBody(true, result, '获取成功')
    } catch (error) {
      $helper.returnBody(false, {}, error.message)
    }
  },

  async view() {
    const { ctx, $service, $helper } = app
    const { id } = ctx.params

    try {
      const result = await $service.page.view(id)
      $helper.returnBody(true, result, '获取成功')
    } catch (error) {
      ctx.status = error.message === '页面已下架' ? 403 : 404
      ctx.body = error.message
    }
  }
})
