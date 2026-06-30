const fs = require('fs')
const path = require('path')

module.exports = app => {
  const { $model } = app

  return {
    async getMyImages(userId, params) {
      const { page = 1, pageSize = 20 } = params

      const query = { author: userId }
      const total = await $model.image.countDocuments(query)
      const list = await $model.image
        .find(query)
        .sort({ created: -1 })
        .skip((page - 1) * pageSize)
        .limit(Number(pageSize))

      return { list, total }
    },

    async uploadImage(userId, file) {
      if (!file) {
        throw new Error('请选择要上传的图片')
      }

      const uploadDir = path.resolve(__dirname, '../public/uploads')
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true })
      }

      const ext = path.extname(file.originalFilename || file.name || '')
      const fileName = Date.now() + '_' + Math.random().toString(36).substr(2, 9) + ext
      const targetPath = path.join(uploadDir, fileName)

      const reader = fs.createReadStream(file.filepath)
      const writer = fs.createWriteStream(targetPath)
      reader.pipe(writer)

      await new Promise((resolve, reject) => {
        writer.on('finish', resolve)
        writer.on('error', reject)
      })

      const url = `/uploads/${fileName}`
      const image = await $model.image.create({
        url,
        name: file.originalFilename || file.name,
        size: file.size,
        author: userId
      })

      return image
    },

    async deleteImage(id) {
      const image = await $model.image.findById(id)
      if (image) {
        const filePath = path.resolve(__dirname, '../public', image.url)
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath)
        }
        await $model.image.findByIdAndDelete(id)
      }

      return {}
    }
  }
}
