module.exports = app => {
  const { mongoose } = app
  const Schema = mongoose.Schema

  const schema = new Schema({
    url: { type: String, default: '' },
    name: { type: String, default: '' },
    size: { type: Number, default: 0 },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'user'
    }
  }, { timestamps: { createdAt: 'created', updatedAt: 'updated' } })

  return mongoose.model('image', schema)
}
