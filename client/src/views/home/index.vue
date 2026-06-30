<template>
  <div class="home-page">
    <el-tabs v-model="activeTab" class="home-tabs">
      <el-tab-pane label="我的页面" name="pageList" />
      <el-tab-pane label="我的模板" name="myTemplate" />
      <el-tab-pane label="模板市场" name="templateList" />
    </el-tabs>
    <div class="home-content">
      <div class="header-bar">
        <el-input
          v-model="keyword"
          placeholder="搜索页面"
          style="width: 300px;"
          clearable
          :prefix-icon="Search"
        />
        <el-button type="primary" @click="handleCreate">
          <el-icon><Plus /></el-icon>
          新建页面
        </el-button>
      </div>
      <div class="page-grid">
        <div v-for="item in pageList" :key="item._id" class="page-card" @click="handleEdit(item)">
          <div class="page-cover">
            <img v-if="item.coverImage" :src="item.coverImage" alt="">
            <div v-else class="no-cover">
              <el-icon :size="48"><Document /></el-icon>
            </div>
          </div>
          <div class="page-info">
            <div class="page-title">{{ item.title }}</div>
            <div class="page-desc">{{ item.description }}</div>
            <div class="page-meta">
              <span>{{ formatDate(item.updated) }}</span>
              <el-tag v-if="item.isPublish" type="success" size="small">已发布</el-tag>
            </div>
          </div>
        </div>
        <div v-if="pageList.length === 0" class="empty-state">
          <el-empty description="暂无页面，点击右上角新建" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Search, Plus, Document } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getPageList, deletePage, copyPage, publishPage } from '@/api'

const router = useRouter()
const activeTab = ref('pageList')
const keyword = ref('')
const pageList = ref([])

onMounted(() => {
  fetchPageList()
})

async function fetchPageList() {
  try {
    const res = await getPageList({ page: 1, pageSize: 20, keyword: keyword.value })
    pageList.value = res.body?.list || []
  } catch (err) {
    console.error(err)
  }
}

function handleCreate() {
  router.push('/editor')
}

function handleEdit(item) {
  router.push({ path: '/editor', query: { id: item._id } })
}

function formatDate(date) {
  if (!date) return ''
  const d = new Date(date)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
</script>

<style lang="scss" scoped>
.home-page {
  padding: 24px;
  min-height: 100%;
  background: #f5f7fa;
}

.home-tabs {
  background: #fff;
  border-radius: 8px;
  padding: 0 20px;

  :deep(.el-tabs__header) {
    margin-bottom: 0;
  }
}

.home-content {
  margin-top: 20px;
}

.header-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.page-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.page-card {
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  }
}

.page-cover {
  width: 100%;
  height: 180px;
  background: #f0f2f5;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .no-cover {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #c0c4cc;
  }
}

.page-info {
  padding: 16px;
}

.page-title {
  font-size: 16px;
  font-weight: 500;
  color: #303133;
  margin-bottom: 8px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.page-desc {
  font-size: 13px;
  color: #909399;
  margin-bottom: 12px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.page-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  color: #c0c4cc;
}

.empty-state {
  grid-column: 1 / -1;
  padding: 80px 0;
}
</style>
