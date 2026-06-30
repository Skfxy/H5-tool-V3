module.exports = app => ({
  async corsproxy() {
    const { ctx, $helper } = app
    $helper.returnBody(true, {}, 'html2canvas 代理接口（待实现）')
  }
})
