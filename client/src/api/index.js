import request from './httpServer'

export function login(data) {
  return request.post('/auth/login', data)
}

export function register(data) {
  return request.post('/auth/register', data)
}

export function getUserInfo() {
  return request.get('/user/info')
}

export function updateUserName(data) {
  return request.post('/user/update/name', data)
}

export function updateUserPass(data) {
  return request.post('/user/update/pass', data)
}

export function getPageList(params) {
  return request.get('/page/list', { params })
}

export function getPageDetail(id) {
  return request.get(`/page/detail/${id}`)
}

export function savePage(data) {
  return request.post('/page/save', data)
}

export function deletePage(data) {
  return request.post('/page/delete', data)
}

export function copyPage(data) {
  return request.post('/page/copy', data)
}

export function publishPage(data) {
  return request.post('/page/publish', data)
}

export function getTemplateList(params) {
  return request.get('/template/list', { params })
}

export function getMyTemplates(params) {
  return request.get('/template/my', { params })
}

export function getImageList(params) {
  return request.get('/image/list', { params })
}

export function uploadImage(data) {
  return request.post('/image/upload', data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
}

export function deleteImage(data) {
  return request.post('/image/delete', data)
}

export function psdUpload(data) {
  return request.post('/psd/upload', data)
}

export function getPageView(id) {
  return request.get(`/view/${id}`)
}
