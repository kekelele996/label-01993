/**
 * 工具页面公共 Mixin
 * 
 * 用于提取工具页面（AES/DES/Base64/URL编解码等）的公共状态和方法，
 * 避免代码重复，提升可维护性。
 * 
 * 包含的公共状态：
 * - inputText: 输入文本
 * - result: 处理结果
 * - loading: 加载状态
 * 
 * 包含的公共方法：
 * - clear(): 清空输入和结果
 * - copy(): 复制结果到剪贴板
 * - process(): 处理主流程（需要组件配合配置）
 * 
 * 组件需要配置的属性（放在 data 中）：
 * - apiFn: 必选，API 函数，用于调用后端接口
 * - needSecretKey: 可选，布尔值，是否需要密钥（默认 false）
 */
export default {
  data() {
    return {
      inputText: '',
      result: '',
      loading: false
    }
  },
  methods: {
    clear() {
      this.inputText = ''
      this.result = ''
    },
    copy() {
      navigator.clipboard.writeText(this.result).then(() => {
        this.$message.success('已复制')
      })
    },
    async process(action) {
      if (!this.inputText.trim()) {
        this.$message.warning('请输入文本')
        return
      }
      
      if (this.needSecretKey && !this.secretKey.trim()) {
        this.$message.warning('请输入密钥')
        return
      }
      
      this.loading = true
      try {
        const params = { text: this.inputText, action }
        if (this.needSecretKey) {
          params.key = this.secretKey
        }
        const res = await this.apiFn(params)
        this.result = res.data.result
      } catch (e) {
        /* handled */
      }
      this.loading = false
    }
  }
}
