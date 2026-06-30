module.exports = app => {
  const { $model } = app

  return {
    async getMyPages(userId, params) {
      const { page = 1, pageSize = 10, keyword = '' } = params

      const query = {
        author: userId,
        isTemplate: false,
        title: { $regex: keyword, $options: 'i' }
      }

      const total = await $model.page.countDocuments(query)
      const list = await $model.page
        .find(query)
        .sort({ updated: -1 })
        .skip((page - 1) * pageSize)
        .limit(Number(pageSize))
        .select('title coverImage description updated isPublish pageMode')

      return { list, total, page: Number(page), pageSize: Number(pageSize) }
    },

    async getPageDetail(id) {
      const page = await $model.page.findById(id)
      if (!page) {
        throw new Error('页面不存在')
      }

      return page
    },

    async createOrUpdate(userId, data) {
      const { _id, ...rest } = data

      if (_id) {
        const page = await $model.page.findByIdAndUpdate(
          _id,
          { ...rest, up_time: Date.now() },
          { new: true }
        )
        return page
      } else {
        const page = await $model.page.create({
          ...rest,
          author: userId,
          add_time: Date.now(),
          up_time: Date.now()
        })
        return page
      }
    },

    async deletePage(id) {
      await $model.page.findByIdAndDelete(id)
      return {}
    },

    async copyPage(userId, id) {
      const page = await $model.page.findById(id)
      if (!page) {
        throw new Error('页面不存在')
      }

      const pageObj = page.toObject()
      delete pageObj._id
      pageObj.title = pageObj.title + ' - 副本'
      pageObj.author = userId
      pageObj.isPublish = false
      pageObj.isTemplate = false
      pageObj.created = undefined
      pageObj.updated = undefined

      const newPage = await $model.page.create(pageObj)
      return newPage
    },

    async publish(id, isPublish) {
      const page = await $model.page.findByIdAndUpdate(
        id,
        { isPublish },
        { new: true }
      )
      return page
    },

    async getPublishTemplates(params) {
      const { page = 1, pageSize = 10 } = params

      const query = { isTemplate: true, isPublish: true }
      const total = await $model.page.countDocuments(query)
      const list = await $model.page
        .find(query)
        .sort({ updated: -1 })
        .skip((page - 1) * pageSize)
        .limit(Number(pageSize))
        .select('title coverImage description updated pageMode')

      return { list, total }
    },

    async getMyTemplates(userId, params) {
      const { page = 1, pageSize = 10 } = params

      const query = { author: userId, isTemplate: true }
      const total = await $model.page.countDocuments(query)
      const list = await $model.page
        .find(query)
        .sort({ updated: -1 })
        .skip((page - 1) * pageSize)
        .limit(Number(pageSize))
        .select('title coverImage description updated isPublish')

      return { list, total }
    },

    async view(id) {
      const page = await $model.page.findById(id)
      if (!page) {
        throw new Error('页面不存在')
      }

      if (page.status === 0) {
        throw new Error('页面已下架')
      }

      return page
    }
  }
}
