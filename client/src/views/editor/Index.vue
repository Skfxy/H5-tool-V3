<template>
  <div class="editor-page">
    <div class="editor-header">
      <div class="header-left">
        <el-button text @click="goBack">
          <el-icon><ArrowLeft /></el-icon>
          返回
        </el-button>
        <el-input
          v-model="projectTitle"
          class="title-input"
          placeholder="未命名场景"
          size="default"
        />
      </div>
      <div class="header-center">
        <el-button-group>
          <el-button @click="handleUndo" :disabled="!editorStore.canUndo">
            <el-icon><RefreshLeft /></el-icon>
            撤销
          </el-button>
          <el-button @click="handleRedo" :disabled="!editorStore.canRedo">
            <el-icon><RefreshRight /></el-icon>
            重做
          </el-button>
        </el-button-group>
        <el-button-group>
          <el-button @click="handleLayerUp" :disabled="!editorStore.activeElementUUID">
            <el-icon><ArrowUp /></el-icon>
            上移
          </el-button>
          <el-button @click="handleLayerDown" :disabled="!editorStore.activeElementUUID">
            <el-icon><ArrowDown /></el-icon>
            下移
          </el-button>
          <el-button @click="handleLayerTop" :disabled="!editorStore.activeElementUUID">
            <el-icon><Top /></el-icon>
            置顶
          </el-button>
          <el-button @click="handleLayerBottom" :disabled="!editorStore.activeElementUUID">
            <el-icon><Bottom /></el-icon>
            置底
          </el-button>
        </el-button-group>
        <el-button @click="handlePreview">
          <el-icon><View /></el-icon>
          预览
        </el-button>
      </div>
      <div class="header-right">
        <el-button @click="handleSave">保存</el-button>
        <el-button type="primary" @click="handlePublish">发布</el-button>
      </div>
    </div>
    <div class="editor-body">
      <div class="editor-left">
        <el-tabs tab-position="left" v-model="activeSideBar">
          <el-tab-pane label="组件" name="component">
            <div class="component-list">
              <div
                v-for="group in componentGroups"
                :key="group.title"
                class="component-group"
              >
                <div class="group-title">{{ group.title }}</div>
                <div class="group-items">
                  <div
                    v-for="comp in group.components"
                    :key="comp.elName"
                    class="component-item"
                    @click="handleAddComponent(comp)"
                  >
                    <el-icon :size="24"><Picture /></el-icon>
                    <span>{{ comp.title }}</span>
                  </div>
                </div>
              </div>
            </div>
          </el-tab-pane>
          <el-tab-pane label="页面" name="page">
            <div class="page-list">
              <div
                v-for="(page, index) in editorStore.projectData.pages"
                :key="page.uuid"
                class="page-item"
                :class="{ active: page.uuid === editorStore.activePageUUID }"
                @click="handleSelectPage(page.uuid)"
              >
                <span class="page-index">{{ index + 1 }}</span>
                <span class="page-name">{{ page.name || `第${index + 1}页` }}</span>
              </div>
              <el-button type="primary" plain size="small" @click="handleAddPage">
                <el-icon><Plus /></el-icon>
                添加页面
              </el-button>
            </div>
          </el-tab-pane>
          <el-tab-pane label="模板" name="template">
            <div class="template-list">
              <el-empty description="模板市场建设中" />
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>
      <div class="editor-canvas">
        <div class="canvas-wrapper">
          <div
            class="canvas"
            :style="{ width: canvasWidth + 'px', height: canvasHeight + 'px' }"
            @click="handleCanvasClick"
            @mousemove="handleCanvasMouseMove"
            @mouseup="handleCanvasMouseUp"
            @mouseleave="handleCanvasMouseUp"
          >
            <div
              v-for="element in currentElements"
              :key="element.uuid"
              class="element-wrapper"
              :class="{ selected: element.uuid === editorStore.activeElementUUID, dragging: draggingId === element.uuid, resizing: resizingId === element.uuid }"
              :style="getElementStyle(element)"
              @click.stop="handleSelectElement(element.uuid)"
              @mousedown="handleElementMouseDown($event, element)"
            >
              <component :is="getComponentName(element.elName)" v-bind="getComponentProps(element)" />
              <div v-if="element.uuid === editorStore.activeElementUUID" class="resize-handles">
                <span class="handle top-left" @mousedown.stop="startResize(element.uuid, 'top-left', $event)"></span>
                <span class="handle top-center" @mousedown.stop="startResize(element.uuid, 'top-center', $event)"></span>
                <span class="handle top-right" @mousedown.stop="startResize(element.uuid, 'top-right', $event)"></span>
                <span class="handle right-center" @mousedown.stop="startResize(element.uuid, 'right-center', $event)"></span>
                <span class="handle bottom-right" @mousedown.stop="startResize(element.uuid, 'bottom-right', $event)"></span>
                <span class="handle bottom-center" @mousedown.stop="startResize(element.uuid, 'bottom-center', $event)"></span>
                <span class="handle bottom-left" @mousedown.stop="startResize(element.uuid, 'bottom-left', $event)"></span>
                <span class="handle left-center" @mousedown.stop="startResize(element.uuid, 'left-center', $event)"></span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="editor-right">
        <el-tabs v-model="activeAttr">
          <el-tab-pane label="属性" name="attr">
            <div v-if="editorStore.activeElementUUID" class="attr-panel">
              <el-collapse v-model="activeCollapse">
                <el-collapse-item title="基础属性" name="1">
                  <el-form label-width="70px">
                    <el-form-item label="宽度">
                      <el-input-number v-model.number="activeStyle.width" :min="10" :max="canvasWidth" @change="updateStyle" />
                    </el-form-item>
                    <el-form-item label="高度">
                      <el-input-number v-model.number="activeStyle.height" :min="10" :max="canvasHeight" @change="updateStyle" />
                    </el-form-item>
                    <el-form-item label="X轴">
                      <el-input-number v-model.number="activeStyle.left" :min="0" :max="canvasWidth" @change="updateStyle" />
                    </el-form-item>
                    <el-form-item label="Y轴">
                      <el-input-number v-model.number="activeStyle.top" :min="0" :max="canvasHeight" @change="updateStyle" />
                    </el-form-item>
                    <el-form-item label="旋转">
                      <el-input-number v-model.number="activeStyle.rotate" :min="-360" :max="360" @change="updateStyle" />
                    </el-form-item>
                    <el-form-item label="层级">
                      <el-input-number v-model.number="activeStyle.zIndex" :min="1" :max="100" @change="updateStyle" />
                    </el-form-item>
                  </el-form>
                </el-collapse-item>
                <el-collapse-item title="文字样式" name="2">
                  <el-form label-width="70px">
                    <el-form-item label="字号">
                      <el-input-number v-model.number="activeStyle.fontSize" :min="12" :max="200" @change="updateStyle" />
                    </el-form-item>
                    <el-form-item label="颜色">
                      <el-color-picker v-model="activeStyle.color" @change="updateStyle" />
                    </el-form-item>
                    <el-form-item label="字重">
                      <el-select v-model="activeStyle.fontWeight" @change="updateStyle">
                        <el-option label="正常" :value="500" />
                        <el-option label="加粗" :value="'bold'" />
                      </el-select>
                    </el-form-item>
                    <el-form-item label="对齐">
                      <el-select v-model="activeStyle.textAlign" @change="updateStyle">
                        <el-option label="左对齐" :value="'left'" />
                        <el-option label="居中" :value="'center'" />
                        <el-option label="右对齐" :value="'right'" />
                      </el-select>
                    </el-form-item>
                    <el-form-item label="行高">
                      <el-input-number v-model.number="activeStyle.lineHeight" :min="1" :max="3" :step="0.1" @change="updateStyle" />
                    </el-form-item>
                    <el-form-item label="字间距">
                      <el-input-number v-model.number="activeStyle.letterSpacing" :min="0" :max="50" @change="updateStyle" />
                    </el-form-item>
                  </el-form>
                </el-collapse-item>
                <el-collapse-item title="背景样式" name="3">
                  <el-form label-width="70px">
                    <el-form-item label="背景色">
                      <el-color-picker v-model="activeStyle.backgroundColor" @change="updateStyle" />
                    </el-form-item>
                    <el-form-item label="背景图">
                      <el-input v-model="activeStyle.backgroundImage" placeholder="图片URL" @change="updateStyle" />
                    </el-form-item>
                    <el-form-item label="背景尺寸">
                      <el-select v-model="activeStyle.backgroundSize" @change="updateStyle">
                        <el-option label="覆盖" :value="'cover'" />
                        <el-option label="包含" :value="'contain'" />
                        <el-option label="拉伸" :value="'100% 100%'" />
                      </el-select>
                    </el-form-item>
                    <el-form-item label="透明度">
                      <el-slider v-model.number="activeStyle.opacity" :min="0" :max="1" :step="0.1" @change="updateStyle" />
                    </el-form-item>
                  </el-form>
                </el-collapse-item>
                <el-collapse-item title="边框样式" name="4">
                  <el-form label-width="70px">
                    <el-form-item label="边框宽度">
                      <el-input-number v-model.number="activeStyle.borderWidth" :min="0" :max="20" @change="updateStyle" />
                    </el-form-item>
                    <el-form-item label="边框颜色">
                      <el-color-picker v-model="activeStyle.borderColor" @change="updateStyle" />
                    </el-form-item>
                    <el-form-item label="边框样式">
                      <el-select v-model="activeStyle.borderStyle" @change="updateStyle">
                        <el-option label="实线" :value="'solid'" />
                        <el-option label="虚线" :value="'dashed'" />
                        <el-option label="点状" :value="'dotted'" />
                        <el-option label="双线" :value="'double'" />
                      </el-select>
                    </el-form-item>
                    <el-form-item label="圆角">
                      <el-input-number v-model.number="activeStyle.borderRadius" :min="0" :max="100" @change="updateStyle" />
                    </el-form-item>
                    <el-form-item label="阴影">
                      <el-input v-model="activeStyle.boxShadow" placeholder="如: 0 2px 8px rgba(0,0,0,0.1)" @change="updateStyle" />
                    </el-form-item>
                  </el-form>
                </el-collapse-item>
                <el-collapse-item title="间距" name="5">
                  <el-form label-width="70px">
                    <el-form-item label="上内边距">
                      <el-input-number v-model.number="activeStyle.paddingTop" :min="0" :max="50" @change="updateStyle" />
                    </el-form-item>
                    <el-form-item label="右内边距">
                      <el-input-number v-model.number="activeStyle.paddingRight" :min="0" :max="50" @change="updateStyle" />
                    </el-form-item>
                    <el-form-item label="下内边距">
                      <el-input-number v-model.number="activeStyle.paddingBottom" :min="0" :max="50" @change="updateStyle" />
                    </el-form-item>
                    <el-form-item label="左内边距">
                      <el-input-number v-model.number="activeStyle.paddingLeft" :min="0" :max="50" @change="updateStyle" />
                    </el-form-item>
                  </el-form>
                </el-collapse-item>
              </el-collapse>
            </div>
            <el-empty v-else description="请选择元素进行编辑" />
          </el-tab-pane>
          <el-tab-pane label="动画" name="animation">
            <div v-if="editorStore.activeElementUUID" class="animation-panel">
              <el-empty description="动画功能建设中" />
            </div>
            <el-empty v-else description="请选择元素" />
          </el-tab-pane>
          <el-tab-pane label="事件" name="event">
            <div v-if="editorStore.activeElementUUID" class="event-panel">
              <el-empty description="事件功能建设中" />
            </div>
            <el-empty v-else description="请选择元素" />
          </el-tab-pane>
          <el-tab-pane label="页面" name="pageAttr">
            <el-form label-width="70px">
              <el-form-item label="背景色">
                <el-color-picker v-model="pageBgColor" @change="updatePageStyle" />
              </el-form-item>
              <el-form-item label="背景图">
                <el-input v-model="pageBgImage" placeholder="背景图URL" @change="updatePageStyle" />
              </el-form-item>
              <el-form-item label="背景尺寸">
                <el-select v-model="pageBgSize" @change="updatePageStyle">
                  <el-option label="覆盖" :value="'cover'" />
                  <el-option label="包含" :value="'contain'" />
                  <el-option label="拉伸" :value="'100% 100%'" />
                </el-select>
              </el-form-item>
            </el-form>
          </el-tab-pane>
        </el-tabs>
      </div>
    </div>
  </div>
</template>

<script setup>import { ref, computed, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ArrowLeft, RefreshLeft, RefreshRight, View, Picture, Plus, ArrowUp, ArrowDown, Top, Bottom } from '@element-plus/icons-vue';
import { ElMessage } from 'element-plus';
import { useEditorStore } from '@/stores/editor';
import componentConfig from './ele-config';
import { _qk_register_components_object } from '@/plugins/index';
import { getPageDetail, savePage } from '@/api';
const route = useRoute();
const router = useRouter();
const editorStore = useEditorStore();
const activeSideBar = ref('component');
const activeAttr = ref('attr');
const activeCollapse = ref(['1', '2', '3', '4', '5']);
const projectTitle = ref('未命名场景');
const canvasWidth = 375;
const canvasHeight = 650;
const draggingId = ref('');
const resizingId = ref('');
const dragStart = ref({ x: 0, y: 0, left: 0, top: 0 });
const resizeStart = ref({ x: 0, y: 0, width: 0, height: 0, left: 0, top: 0 });
const resizeType = ref('');
const componentGroups = componentConfig;
const currentElements = computed(() => {
 return editorStore.activePage?.elements || [];
});
const activeStyle = computed({
 get() {
 return editorStore.activeElement?.commonStyle || {};
 },
 set(val) {
 if (editorStore.activeElement) {
 editorStore.activeElement.commonStyle = { ...editorStore.activeElement.commonStyle, ...val };
 }
 }
});
const pageBgColor = computed({
 get() {
 return editorStore.activePage?.commonStyle?.backgroundColor || '#ffffff';
 },
 set(val) {
 if (editorStore.activePage?.commonStyle) {
 editorStore.activePage.commonStyle.backgroundColor = val;
 }
 }
});
const pageBgImage = computed({
 get() {
 return editorStore.activePage?.commonStyle?.backgroundImage || '';
 },
 set(val) {
 if (editorStore.activePage?.commonStyle) {
 editorStore.activePage.commonStyle.backgroundImage = val;
 }
 }
});
const pageBgSize = computed({
 get() {
 return editorStore.activePage?.commonStyle?.backgroundSize || 'cover';
 },
 set(val) {
 if (editorStore.activePage?.commonStyle) {
 editorStore.activePage.commonStyle.backgroundSize = val;
 }
 }
});
function getComponentName(elName) {
 const nameMap = {
 'qk-text': 'QkText',
 'qk-image': 'QkImage',
 'qk-button': 'QkButton',
 'qk-rectangle-border': 'QkRectangleBorder',
 'qk-image-carousel': 'QkImageCarousel',
 'qk-iframe': 'QkIframe',
 'qk-bg-music': 'QkBgMusic'
 };
 return _qk_register_components_object[nameMap[elName]] || null;
}
function getComponentProps(element) {
 const props = { ...element.propsValue };
 if (element.value) {
 props.text = element.value;
 }
 if (element.elName === 'qk-image') {
 props.imageSrc = element.propsValue.imageSrc || '';
 }
 if (element.elName === 'qk-bg-music') {
 props.musicSrc = element.propsValue.musicSrc || '';
 }
 return props;
}
function getElementStyle(element) {
 const style = element.commonStyle;
 return {
 position: style.position || 'absolute',
 width: style.width + 'px',
 height: style.height + 'px',
 top: style.top + 'px',
 left: style.left + 'px',
 transform: `rotate(${style.rotate || 0}deg)`,
 zIndex: style.zIndex || 1,
 opacity: style.opacity ?? 1,
 fontSize: style.fontSize + 'px',
 fontWeight: style.fontWeight,
 lineHeight: style.lineHeight,
 letterSpacing: style.letterSpacing + 'px',
 textAlign: style.textAlign,
 color: style.color,
 backgroundColor: style.backgroundColor,
 backgroundImage: style.backgroundImage ? `url(${style.backgroundImage})` : '',
 backgroundSize: style.backgroundSize,
 borderWidth: style.borderWidth + 'px',
 borderColor: style.borderColor,
 borderStyle: style.borderStyle,
 borderRadius: style.borderRadius + 'px',
 paddingTop: style.paddingTop + 'px',
 paddingRight: style.paddingRight + 'px',
 paddingBottom: style.paddingBottom + 'px',
 paddingLeft: style.paddingLeft + 'px',
 marginTop: style.marginTop + 'px',
 marginRight: style.marginRight + 'px',
 marginBottom: style.marginBottom + 'px',
 marginLeft: style.marginLeft + 'px',
 boxShadow: style.boxShadow
 };
}
function handleAddComponent(comp) {
 editorStore.addElement(comp);
}
function handleSelectElement(uuid) {
 editorStore.setActiveElementUUID(uuid);
}
function handleCanvasClick() {
 editorStore.setActiveElementUUID('');
}
function handleSelectPage(uuid) {
 editorStore.setActivePageUUID(uuid);
}
function handleAddPage() {
 editorStore.addPage();
}
function handleUndo() {
 editorStore.editorUndo();
}
function handleRedo() {
 editorStore.editorRedo();
}
function handleLayerUp() {
 editorStore.resetElementZIndex(editorStore.activeElementUUID, 'layerUp');
}
function handleLayerDown() {
 editorStore.resetElementZIndex(editorStore.activeElementUUID, 'layerDown');
}
function handleLayerTop() {
 editorStore.resetElementZIndex(editorStore.activeElementUUID, 'layerTop');
}
function handleLayerBottom() {
 editorStore.resetElementZIndex(editorStore.activeElementUUID, 'layerBottom');
}
function handleElementMouseDown(event, element) {
 if (event.target.classList.contains('handle'))
 return;
 editorStore.setActiveElementUUID(element.uuid);
 draggingId.value = element.uuid;
 dragStart.value = {
 x: event.clientX,
 y: event.clientY,
 left: element.commonStyle.left,
 top: element.commonStyle.top
 };
 event.preventDefault();
}
function handleCanvasMouseMove(event) {
 if (draggingId.value) {
 const deltaX = event.clientX - dragStart.value.x;
 const deltaY = event.clientY - dragStart.value.y;
 const element = editorStore.activeElement;
 if (element) {
 element.commonStyle.left = Math.max(0, Math.min(canvasWidth - element.commonStyle.width, dragStart.value.left + deltaX));
 element.commonStyle.top = Math.max(0, Math.min(canvasHeight - element.commonStyle.height, dragStart.value.top + deltaY));
 }
 }
 else if (resizingId.value) {
 const deltaX = event.clientX - resizeStart.value.x;
 const deltaY = event.clientY - resizeStart.value.y;
 const element = editorStore.activeElement;
 if (!element)
 return;
 const style = element.commonStyle;
 const type = resizeType.value;
 switch (type) {
 case 'top-left':
 style.width = Math.max(20, resizeStart.value.width - deltaX);
 style.height = Math.max(20, resizeStart.value.height - deltaY);
 style.left = resizeStart.value.left + deltaX;
 style.top = resizeStart.value.top + deltaY;
 break;
 case 'top-center':
 style.height = Math.max(20, resizeStart.value.height - deltaY);
 style.top = resizeStart.value.top + deltaY;
 break;
 case 'top-right':
 style.width = Math.max(20, resizeStart.value.width + deltaX);
 style.height = Math.max(20, resizeStart.value.height - deltaY);
 style.top = resizeStart.value.top + deltaY;
 break;
 case 'right-center':
 style.width = Math.max(20, resizeStart.value.width + deltaX);
 break;
 case 'bottom-right':
 style.width = Math.max(20, resizeStart.value.width + deltaX);
 style.height = Math.max(20, resizeStart.value.height + deltaY);
 break;
 case 'bottom-center':
 style.height = Math.max(20, resizeStart.value.height + deltaY);
 break;
 case 'bottom-left':
 style.width = Math.max(20, resizeStart.value.width - deltaX);
 style.height = Math.max(20, resizeStart.value.height + deltaY);
 style.left = resizeStart.value.left + deltaX;
 break;
 case 'left-center':
 style.width = Math.max(20, resizeStart.value.width - deltaX);
 style.left = resizeStart.value.left + deltaX;
 break;
 }
 }
}
function handleCanvasMouseUp() {
 if (draggingId.value || resizingId.value) {
 editorStore.addHistoryCache();
 }
 draggingId.value = '';
 resizingId.value = '';
 resizeType.value = '';
}
function startResize(uuid, type, event) {
 resizingId.value = uuid;
 resizeType.value = type;
 const element = editorStore.activeElement;
 if (element) {
 resizeStart.value = {
 x: event.clientX,
 y: event.clientY,
 width: element.commonStyle.width,
 height: element.commonStyle.height,
 left: element.commonStyle.left,
 top: element.commonStyle.top
 };
 }
 event.preventDefault();
}
function updateStyle() {
 editorStore.addHistoryCache();
}
function updatePageStyle() {
 editorStore.addHistoryCache();
}
function goBack() {
 router.push('/home/page-list');
}
async function handleSave() {
 try {
 const data = {
 ...editorStore.projectData,
 title: projectTitle.value
 };
 const res = await savePage(data);
 if (res.status) {
 ElMessage.success('保存成功');
 }
 }
 catch (err) {
 console.error(err);
 }
}
function handlePublish() {
 ElMessage.info('发布功能建设中');
}
function handlePreview() {
 ElMessage.info('预览功能建设中');
}
onMounted(() => {
 const pageId = route.query.id;
 if (pageId) {
 loadPageData(pageId);
 }
 else {
 editorStore.setProjectData(null);
 }
});
async function loadPageData(id) {
 try {
 const res = await getPageDetail(id);
 if (res.status && res.body) {
 projectTitle.value = res.body.title || '未命名场景';
 editorStore.setProjectData(res.body);
 }
 }
 catch (err) {
 console.error(err);
 }
}
</script>

<style lang="scss" scoped>
.editor-page {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f7fa;
}

.editor-header {
  height: 56px;
  background: #fff;
  border-bottom: 1px solid #ebeef5;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  flex-shrink: 0;

  .header-left {
    display: flex;
    align-items: center;
    gap: 16px;

    .title-input {
      width: 280px;
    }
  }

  .header-center {
    display: flex;
    gap: 12px;
  }

  .header-right {
    display: flex;
    gap: 12px;
  }
}

.editor-body {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.editor-left {
  width: 280px;
  background: #fff;
  border-right: 1px solid #ebeef5;
  flex-shrink: 0;

  :deep(.el-tabs--left) {
    height: 100%;
  }

  :deep(.el-tabs__content) {
    height: 100%;
    overflow-y: auto;
  }
}

.component-list {
  padding: 16px;
}

.component-group {
  margin-bottom: 20px;

  .group-title {
    font-size: 14px;
    font-weight: 500;
    color: #606266;
    margin-bottom: 12px;
  }

  .group-items {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
  }

  .component-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 16px 8px;
    background: #f5f7fa;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.2s;

    &:hover {
      background: #ecf5ff;
      color: #409eff;
    }

    span {
      font-size: 12px;
      margin-top: 8px;
    }
  }
}

.page-list {
  padding: 16px;

  .page-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    border-radius: 4px;
    cursor: pointer;
    margin-bottom: 8px;

    &:hover {
      background: #f5f7fa;
    }

    &.active {
      background: #ecf5ff;
      color: #409eff;
    }

    .page-index {
      width: 24px;
      height: 24px;
      background: #ebeef5;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
    }

    .page-name {
      font-size: 14px;
    }
  }
}

.editor-canvas {
  flex: 1;
  overflow: auto;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 40px;

  .canvas-wrapper {
    background: #fff;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    border-radius: 4px;
    padding: 0;
  }

  .canvas {
    position: relative;
    background: #fff;
    overflow: hidden;
  }
}

.element-wrapper {
  position: absolute;
  cursor: move;
  box-sizing: border-box;
  user-select: none;

  &.selected {
    outline: 2px solid #409eff;
    outline-offset: 2px;
  }

  &.dragging {
    z-index: 9999;
    cursor: grabbing;
  }

  &.resizing {
    z-index: 9999;
  }
}

.resize-handles {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;

  .handle {
    position: absolute;
    width: 8px;
    height: 8px;
    background: #fff;
    border: 1px solid #409eff;
    border-radius: 50%;
    cursor: move;
    pointer-events: auto;
    z-index: 10;

    &.top-left {
      top: -4px;
      left: -4px;
      cursor: nwse-resize;
    }

    &.top-center {
      top: -4px;
      left: 50%;
      transform: translateX(-50%);
      cursor: ns-resize;
    }

    &.top-right {
      top: -4px;
      right: -4px;
      cursor: nesw-resize;
    }

    &.right-center {
      top: 50%;
      right: -4px;
      transform: translateY(-50%);
      cursor: ew-resize;
    }

    &.bottom-right {
      bottom: -4px;
      right: -4px;
      cursor: nwse-resize;
    }

    &.bottom-center {
      bottom: -4px;
      left: 50%;
      transform: translateX(-50%);
      cursor: ns-resize;
    }

    &.bottom-left {
      bottom: -4px;
      left: -4px;
      cursor: nesw-resize;
    }

    &.left-center {
      top: 50%;
      left: -4px;
      transform: translateY(-50%);
      cursor: ew-resize;
    }
  }
}

.editor-right {
  width: 320px;
  background: #fff;
  border-left: 1px solid #ebeef5;
  flex-shrink: 0;
  overflow-y: auto;

  :deep(.el-tabs__content) {
    padding: 16px;
  }
}

.attr-panel {
  :deep(.el-collapse-item__header) {
    font-weight: 500;
  }
}
</style>
