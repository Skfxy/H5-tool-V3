module.exports = app => ({
  async getCooperationUserListByPageId() {
    const { ctx, $helper } = app
    $helper.returnBody(true, [], '获取成功')
  },

  async addCooperationUser() {
    const { ctx, $helper } = app
    $helper.returnBody(true, {}, '添加成功')
  },

  async removeCooperationUser() {
    const { ctx, $helper } = app
    $helper.returnBody(true, {}, '删除成功')
  }
})
