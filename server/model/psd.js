module.exports = app => {
  const { mongoose } = app
  const Schema = mongoose.Schema

  const schema = new Schema({
    url: { type: String, default: '' },
    psdJson: Schema.Types.Mixed,
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'user'
    }
  }, { timestamps: { createdAt: 'created', updatedAt: 'updated' } })

  return mongoose.model('psd', schema)
}
