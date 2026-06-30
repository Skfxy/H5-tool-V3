import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { createUUID, deepClone } from '@/utils'

const elementConfig = {
  elName: '',
  animations: [],
  commonStyle: {
    position: 'absolute',
    width: 375,
    height: 30,
    top: 200,
    left: 0,
    rotate: 0,
    paddingTop: 0,
    paddingLeft: 0,
    paddingRight: 0,
    paddingBottom: 0,
    marginTop: 0,
    marginLeft: 0,
    marginRight: 0,
    marginBottom: 0,
    borderWidth: 0,
    borderColor: '',
    borderStyle: 'solid',
    borderRadius: 0,
    boxShadow: '',
    fontSize: 16,
    fontWeight: 500,
    lineHeight: 1.4,
    letterSpacing: 0,
    textAlign: 'center',
    color: '#000000',
    backgroundColor: '',
    backgroundImage: '',
    backgroundSize: 'cover',
    opacity: 1,
    zIndex: 1
  },
  events: [],
  propsValue: {},
  value: '',
  valueType: 'String'
}

const pageConfig = {
  name: '',
  elements: [],
  commonStyle: {
    backgroundColor: '',
    backgroundImage: '',
    backgroundSize: 'cover'
  },
  config: {}
}

const projectConfig = {
  name: '',
  title: '未命名场景',
  description: '我用九通可视化编辑器做了一个超酷炫的H5，快来看看吧。',
  coverImage: '',
  auther: '',
  script: '',
  width: 375,
  height: 650,
  pages: []
}

function getElementConfig(element, extendStyle = {}) {
  const elementData = deepClone(element)
  const type = elementData.valueType || 'String'
  const dict = {
    String: '',
    Array: [],
    Object: {},
    Boolean: false,
    Number: 0
  }
  const elementConfigData = deepClone(elementConfig)
  const config = {
    uuid: createUUID(),
    ...elementConfigData,
    elName: elementData.elName,
    propsValue: deepClone(elementData.needProps || {})
  }
  config.commonStyle = { ...config.commonStyle, ...elementData.defaultStyle }
  config.commonStyle = { ...config.commonStyle, ...extendStyle }
  config.value = element.defaultValue || dict[type]
  config.valueType = type
  return config
}

function copyElement(element, extendStyle = {}) {
  element = deepClone(element)
  element.uuid = createUUID()
  element.commonStyle = { ...element.commonStyle, ...extendStyle }
  element.commonStyle.top = element.commonStyle.top + 10
  element.commonStyle.left = element.commonStyle.left + 10
  return element
}

function getPageConfig() {
  return {
    uuid: createUUID(),
    ...deepClone(pageConfig)
  }
}

function copyPage(data) {
  const pageData = deepClone(data)
  pageData.uuid = createUUID()
  pageData.elements = pageData.elements.map(element => copyElement(element))
  return pageData
}

function getProjectConfig() {
  const project = deepClone(projectConfig)
  const onePage = getPageConfig()
  project.pages.push({ ...onePage })
  return { ...project }
}

export const useEditorStore = defineStore('editor', () => {
  const projectData = ref({})
  const activePageUUID = ref('')
  const activeElementUUID = ref('')
  const historyCache = ref([])
  const currentHistoryIndex = ref(-1)
  const activeAttrEditCollapse = ref(['1'])
  const loading = ref(false)

  const activePage = computed(() => {
    if (!projectData.value.pages || !activePageUUID.value) {
      return { commonStyle: {}, config: {}, elements: [] }
    }
    return projectData.value.pages.find(v => v.uuid === activePageUUID.value) || { commonStyle: {}, config: {}, elements: [] }
  })

  const activeElement = computed(() => {
    if (!projectData.value.pages) {
      return { commonStyle: {}, propsValue: {} }
    }
    const page = projectData.value.pages.find(v => v.uuid === activePageUUID.value)
    if (!page) return { commonStyle: {}, propsValue: {} }
    return page.elements.find(v => v.uuid === activeElementUUID.value) || { commonStyle: {}, propsValue: {} }
  })

  const canUndo = computed(() => currentHistoryIndex.value > 0)
  const canRedo = computed(() => historyCache.value.length > currentHistoryIndex.value + 1)

  function setProjectData(data) {
    projectData.value = data || getProjectConfig()
    if (!projectData.value.pages || !projectData.value.pages.length) {
      addPage()
    }
    if (projectData.value.pages && projectData.value.pages.length > 0) {
      setActivePageUUID(projectData.value.pages[0].uuid)
    }
    addHistoryCache()
  }

  function setActivePageUUID(uuid) {
    activePageUUID.value = uuid
    activeElementUUID.value = ''
  }

  function setActiveElementUUID(uuid) {
    activeElementUUID.value = uuid
  }

  function updateCoverImage(url) {
    projectData.value.coverImage = url
    addHistoryCache()
  }

  function addPage(uuid) {
    const data = getPageConfig()
    let index = -1
    if (uuid) {
      index = projectData.value.pages.findIndex(v => v.uuid === uuid)
    } else {
      index = projectData.value.pages.length - 1
    }
    if (index >= 0) {
      projectData.value.pages.splice(index + 1, 0, data)
    } else {
      projectData.value.pages.push(data)
    }
    addHistoryCache()
  }

  function deletePage(uuid) {
    const pages = projectData.value.pages
    const index = pages.findIndex(v => v.uuid === uuid)
    if (index === -1) return

    if (pages.length === 1 && activePageUUID.value === uuid) {
      addPage()
      activePageUUID.value = pages[1].uuid
      pages.splice(index, 1)
      addHistoryCache()
      return
    }

    if (index === 0 && activePageUUID.value === uuid) {
      activePageUUID.value = pages[1].uuid
    }

    if (index > 0 && activePageUUID.value === uuid) {
      activePageUUID.value = pages[index - 1].uuid
    }

    pages.splice(index, 1)
    addHistoryCache()
  }

  function copyPage(uuid) {
    const pageData = projectData.value.pages.find(v => v.uuid === uuid)
    const data = copyPage(pageData)
    projectData.value.pages.push(data)
    addHistoryCache()
  }

  function addElement(elData) {
    const page = activePage.value
    const data = getElementConfig(elData, { zIndex: page.elements.length + 1 })
    page.elements.push(data)
    activeElementUUID.value = data.uuid
    addHistoryCache()
  }

  function copyElement(elData) {
    const copyOrignData = elData || activeElement.value
    const page = activePage.value
    const data = copyElement(copyOrignData, { zIndex: page.elements.length + 1 })
    page.elements.push(data)
    activeElementUUID.value = data.uuid
    addHistoryCache()
  }

  function deleteElement(uuid) {
    const page = activePage.value
    const elementIndex = page.elements.findIndex(v => v.uuid === uuid)
    if (elementIndex === -1) return
    if (uuid === activeElementUUID.value) {
      activeElementUUID.value = ''
    }
    page.elements.splice(elementIndex, 1)
    addHistoryCache()
  }

  function resetElementCommonStyle(style) {
    const element = activeElement.value
    element.commonStyle = { ...element.commonStyle, ...style }
    addHistoryCache()
  }

  function updateElementProp(key, value) {
    const element = activeElement.value
    element.propsValue[key] = value
    addHistoryCache()
  }

  function addElementAnimate(animationName) {
    const animateDefaultData = {
      type: animationName,
      duration: 1,
      infinite: '',
      interationCount: 1,
      delay: 0
    }
    activeElement.value.animations.push(animateDefaultData)
    addHistoryCache()
  }

  function deleteElementAnimate(index) {
    activeElement.value.animations.splice(index, 1)
    addHistoryCache()
  }

  function addElementEvent(type) {
    const eventDefaultData = {
      type: type,
      url: ''
    }
    activeElement.value.events.push(eventDefaultData)
    addHistoryCache()
  }

  function deleteElementEvent(index) {
    activeElement.value.events.splice(index, 1)
    addHistoryCache()
  }

  function elementCommand(command) {
    const elData = activeElement.value
    switch (command) {
      case 'copy':
        copyElement(elData)
        break
      case 'delete':
        deleteElement(elData.uuid)
        break
      case 'fontA+':
        resetElementCommonStyle({ fontSize: elData.commonStyle.fontSize + 1 })
        break
      case 'fontA-':
        resetElementCommonStyle({ fontSize: elData.commonStyle.fontSize - 1 })
        break
      case 'fontB':
        resetElementCommonStyle({
          fontWeight: elData.commonStyle.fontWeight === 'bold' ? 'normal' : 'bold'
        })
        break
      case 'layerUp':
        resetElementZIndex(elData.uuid, 'layerUp')
        break
      case 'layerDown':
        resetElementZIndex(elData.uuid, 'layerDown')
        break
      case 'layerTop':
        resetElementZIndex(elData.uuid, 'layerTop')
        break
      case 'layerBottom':
        resetElementZIndex(elData.uuid, 'layerBottom')
        break
      default:
        break
    }
  }

  function resetElementZIndex(uuid, type) {
    uuid = uuid || activeElementUUID.value
    const page = activePage.value
    const currentElement = page.elements.find(v => v.uuid === uuid)
    const itemZIndex = currentElement.commonStyle.zIndex
    const maxIndex = page.elements.length
    const minIndex = 1
    const zIndexDirc = {
      layerUp: Math.min(itemZIndex + 1, maxIndex),
      layerDown: Math.max(itemZIndex - 1, minIndex),
      layerTop: maxIndex,
      layerBottom: minIndex,
      set0: 0
    }
    if (zIndexDirc[type] === undefined) return
    const currentZIndex = zIndexDirc[type]
    currentElement.commonStyle.zIndex = currentZIndex
    page.elements.forEach(item => {
      if (uuid === item.uuid) return
      if (type === 'layerUp' && item.commonStyle.zIndex === currentZIndex) {
        item.commonStyle.zIndex--
      }
      if (type === 'layerDown' && item.commonStyle.zIndex === currentZIndex) {
        item.commonStyle.zIndex++
      }
      if (type === 'layerTop' && item.commonStyle.zIndex > itemZIndex) {
        item.commonStyle.zIndex--
      }
      if ((type === 'layerBottom' || type === 'set0') && item.commonStyle.zIndex < itemZIndex) {
        item.commonStyle.zIndex++
      }
    })
    addHistoryCache()
  }

  function addHistoryCache() {
    if (currentHistoryIndex.value + 1 < historyCache.value.length) {
      historyCache.value.splice(currentHistoryIndex.value + 1)
    }
    historyCache.value.push({
      projectData: deepClone(projectData.value),
      activePageUUID: activePageUUID.value,
      activeElementUUID: activeElementUUID.value
    })
    if (historyCache.value.length > 100) {
      historyCache.value.shift()
    }
    currentHistoryIndex.value = historyCache.value.length - 1
  }

  function editorUndo() {
    if (!canUndo.value) return
    const prevState = historyCache.value[currentHistoryIndex.value - 1]
    projectData.value = deepClone(prevState.projectData)
    activePageUUID.value = prevState.activePageUUID
    activeElementUUID.value = prevState.activeElementUUID
    currentHistoryIndex.value--
  }

  function editorRedo() {
    if (!canRedo.value) return
    const nextState = historyCache.value[currentHistoryIndex.value + 1]
    projectData.value = deepClone(nextState.projectData)
    activePageUUID.value = nextState.activePageUUID
    activeElementUUID.value = nextState.activeElementUUID
    currentHistoryIndex.value++
  }

  function updateActiveAttrEditCollapse(data) {
    activeAttrEditCollapse.value = [...data]
  }

  return {
    projectData,
    activePageUUID,
    activeElementUUID,
    historyCache,
    currentHistoryIndex,
    activeAttrEditCollapse,
    loading,
    activePage,
    activeElement,
    canUndo,
    canRedo,
    setProjectData,
    setActivePageUUID,
    setActiveElementUUID,
    updateCoverImage,
    addPage,
    deletePage,
    copyPage,
    addElement,
    copyElement,
    deleteElement,
    resetElementCommonStyle,
    updateElementProp,
    addElementAnimate,
    deleteElementAnimate,
    addElementEvent,
    deleteElementEvent,
    elementCommand,
    resetElementZIndex,
    editorUndo,
    editorRedo,
    updateActiveAttrEditCollapse,
    getProjectConfig,
    getPageConfig,
    getElementConfig,
    copyPage: copyPage,
    copyElement: copyElement
  }
})
