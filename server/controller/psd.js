module.exports = app => ({
  async psdUpload() {
    const { ctx, $helper } = app
    $helper.returnBody(true, {}, 'PSD上传接口（待实现）')
  }
})
