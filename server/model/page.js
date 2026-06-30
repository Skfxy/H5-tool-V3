module.exports = app => {
  const { mongoose } = app
  const Schema = mongoose.Schema

  const schema = new Schema({
    title: { type: String, default: '未命名场景' },
    coverImage: { type: String, default: '' },
    description: { type: String, default: '我用Quark可视化编辑器做了一个超酷炫的H5，快来看看吧。' },
    shareConfig: {
      shareWx: false,
      coverImage: { type: String, default: '' },
      title: { type: String, default: '这是#分享者#的大力推荐' },
      description: { type: String, default: '这是#分享者#大力推荐的H5' }
    },
    pages: Schema.Types.Mixed,
    script: { type: String, default: '' },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'user'
    },
    width: { type: Number, default: 375 },
    height: { type: Number, default: 611 },
    pageMode: { type: String, default: 'h5' },
    flipType: { type: Number, default: 0 },
    slideNumber: { type: Boolean, default: false },
    status: { type: Number, enum: [0, 1], default: 1 },
    isPublish: { type: Boolean, default: false },
    isTemplate: { type: Boolean, default: false },
    members: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'user'
    }],
    version: { type: Number, default: 1 }
  }, { timestamps: { createdAt: 'created', updatedAt: 'updated' } })

  return mongoose.model('page', schema)
}
