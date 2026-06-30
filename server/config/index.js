module.exports = {
  port: 4000,
  mongodb: {
    url: 'mongodb://localhost:27017/quark-v3',
    options: {}
  },
  middleware: ['handlerError'],
  jwt: { secret: 'quark-h5-v3-secret-key-2024' },
  crypto: { secret: 'quark-h5-v3-crypto-secret' },
  baseUrl: ''
}
