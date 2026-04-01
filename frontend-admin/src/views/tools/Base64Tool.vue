<template>
  <div class="tool-page">
    <h2 class="page-title">Base64 编解码</h2>
    <p class="page-desc">将文本编码为 Base64 格式，或将 Base64 字符串解码为原始文本。</p>

    <div class="page-card">
      <div class="tool-section">
        <div class="section-label">输入文本</div>
        <el-input v-model="inputText" type="textarea" :rows="5" placeholder="请输入文本..." />
      </div>

      <div class="action-bar">
        <el-button type="primary" :loading="loading" @click="process('ENCODE')">编码</el-button>
        <el-button type="primary" :loading="loading" @click="process('DECODE')">解码</el-button>
        <el-button @click="clear">清空</el-button>
        <el-button v-if="result" @click="copy">复制结果</el-button>
      </div>

      <div v-if="result" class="tool-section">
        <div class="section-label">结果</div>
        <div class="result-area">{{ result }}</div>
      </div>
    </div>
  </div>
</template>

<script>
import { base64Process } from '@/api/tools'
import toolBase from '@/mixins/toolBase'

export default {
  name: 'Base64Tool',
  mixins: [toolBase],
  methods: {
    process(action) {
      this.processWithLoading(() => base64Process({ text: this.inputText, action }))
    }
  }
}
</script>
