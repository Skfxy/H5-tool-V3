const isDev = import.meta.env.DEV

const config = {
  isDevelop: isDev,
  baseURL: isDev ? '/api' : '',
  canvasH5Width: 375,
  canvasH5Height: 650,
  pageModeList: [
    {
      value: 'h5',
      label: 'H5',
      disabled: false
    },
    {
      value: 'longPage',
      label: '长页H5',
      disabled: false
    }
  ]
}

export default config
