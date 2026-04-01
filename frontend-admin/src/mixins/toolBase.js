
/**
 * 工具组件通用混入（Mixin）
 * 提取所有工具页面的公共状态和方法
 * 包含：输入文本、结果、加载状态、清空、复制功能，以及通用处理流程
 */
export default {
  data() {
    return {
      // 输入文本
      inputText: '',
      // 处理结果
      result: '',
      // 加载状态
      loading: false
    }
  },
  methods: {
    /**
     * 清空输入和结果
     */
    clear() {
      this.inputText = ''
      this.result = ''
    },
    /**
     * 复制结果到剪贴板
     */
    copy() {
      navigator.clipboard.writeText(this.result).then(() => {
        this.$message.success('已复制')
      })
    },
    /**
     * 通用处理流程
     * @param {Function} processor - 实际处理函数（返回 Promise）
     * @param {Function} validator - 额外的校验函数（可选）
     */
    async processWithLoading(processor, validator) {
      if (!this.inputText.trim()) {
        this.$message.warning('请输入文本')
        return
      }
      if (validator && !validator()) {
        return
      }
      this.loading = true
      try {
        const res = await processor()
        this.result = res.data.result
      } catch (e) {
        // 错误已在拦截器中处理
      }
      this.loading = false
    }
  }
}
