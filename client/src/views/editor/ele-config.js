import config from '@/config'

export default [
  {
    title: '基础组件',
    components: [
      {
        elName: 'qk-text',
        title: '文字',
        icon: 'iconfont iconwenben',
        valueType: '',
        defaultStyle: {
          height: 40
        }
      },
      {
        elName: 'qk-image',
        title: '图片',
        icon: 'iconfont icontupian',
        valueType: '',
        defaultStyle: {
          height: 200
        }
      },
      {
        elName: 'qk-button',
        title: '按钮',
        icon: 'iconfont iconanniuzu',
        valueType: '',
        defaultStyle: {
          width: 140,
          height: 40,
          paddingTop: 10,
          paddingBottom: 10,
          borderColor: '#999999',
          borderStyle: 'solid',
          borderWidth: 1,
          borderRadius: 4
        }
      },
      {
        elName: 'qk-rectangle-border',
        title: '矩形边框',
        icon: 'iconfont iconjuxing',
        valueType: '',
        defaultStyle: {
          width: 120,
          height: 100,
          borderColor: '#999999',
          borderStyle: 'solid',
          borderWidth: 2
        }
      },
      {
        elName: 'qk-rectangle-border',
        title: '分割线',
        icon: 'iconfont icon758bianjiqi_fengexian',
        valueType: '',
        defaultStyle: {
          height: 1,
          width: 300,
          backgroundColor: '#999999'
        }
      },
      {
        elName: 'qk-image-carousel',
        title: '图片轮播',
        icon: 'iconfont iconshouyelunbotu',
        valueType: '',
        defaultStyle: {
          height: 210
        }
      },
      {
        elName: 'qk-iframe',
        title: '内嵌iframe',
        icon: 'iconfont iconiframetianjia',
        valueType: '',
        defaultStyle: {
          width: config.canvasH5Width,
          height: 300,
          paddingTop: 10,
          paddingBottom: 10
        }
      },
      {
        elName: 'qk-bg-music',
        title: '音乐',
        icon: 'iconfont iconyinlemusic217',
        valueType: '',
        defaultStyle: {
          height: 52,
          width: 52
        }
      }
    ]
  },
  {
    title: '表单组件',
    components: [
      {
        elName: 'input',
        title: '文本框',
        icon: 'iconfont iconwenbenkuang'
      },
      {
        elName: 'radio',
        title: '单选框',
        icon: 'iconfont iconplus-radio'
      },
      {
        elName: 'checkbox',
        title: '复选框',
        icon: 'iconfont iconduoxuan'
      },
      {
        elName: 'date',
        title: '日期选择器',
        icon: 'iconfont iconriqi'
      },
      {
        elName: 'time',
        title: '时间选择器',
        icon: 'iconfont iconshijian'
      },
      {
        elName: 'datetime',
        title: '日期时间',
        icon: 'iconfont iconriqishijian'
      }
    ]
  },
  {
    title: '功能组件',
    components: []
  },
  {
    title: '业务组件',
    components: []
  }
]
