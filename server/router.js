module.exports = app => {
  const { router, $controller, $middleware } = app

  router.post('/api/auth/login', $controller.auth.login)
  router.post('/api/auth/register', $controller.auth.register)

  router.get('/api/user/info', $middleware.auth, $controller.user.getUserInfo)
  router.post('/api/user/update/name', $middleware.auth, $controller.user.updateUserName)
  router.post('/api/user/update/pass', $middleware.auth, $controller.user.updateUserPass)

  router.get('/api/page/list', $middleware.auth, $controller.page.myPages)
  router.get('/api/page/detail/:id', $middleware.auth, $controller.page.pageDetail)
  router.post('/api/page/save', $middleware.auth, $controller.page.createOrUpdate)
  router.post('/api/page/delete', $middleware.auth, $controller.page.deletePage)
  router.post('/api/page/copy', $middleware.auth, $controller.page.copyPage)
  router.post('/api/page/publish', $middleware.auth, $controller.page.publish)

  router.get('/api/template/list', $middleware.auth, $controller.page.getPublishTemplates)
  router.get('/api/template/my', $middleware.auth, $controller.page.getMyTemplates)

  router.get('/api/image/list', $middleware.auth, $controller.image.getMyImages)
  router.post('/api/image/upload', $middleware.auth, $controller.image.uploadImage)
  router.post('/api/image/delete', $middleware.auth, $controller.image.deleteImage)

  router.post('/api/psd/upload', $middleware.auth, $controller.psd.psdUpload)

  router.get('/api/view/:id', $controller.page.view)

  return router
}
