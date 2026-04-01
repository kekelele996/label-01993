/**
 * 工具页面通用混入
 * 提取各工具组件公共状态和方法：
 * - 公共状态: inputText, result, loading
 * - 基础方法: clear(), copy()
 * - 通用流程: executeProcess() 封装加载状态、参数校验、异常处理
 * 使用场景：AES、DES、Base64、URL 编解码等工具页面复用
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
    /**
     * 工具处理通用流程骨架
     * @param {Function} apiFn - 具体 API 调用函数
     * @param {Object|Function} paramsOrFn - 请求参数对象，或返回参数的函数（用于复杂校验）
     * 各组件只需关注：调用哪个API、传什么参数
     */
    async executeProcess(apiFn, paramsOrFn) {
      if (!this.inputText.trim()) {
        this.$message.warning('请输入文本')
        return
      }
      const params = typeof paramsOrFn === 'function' ? paramsOrFn() : paramsOrFn
      if (!params) return
      this.loading = true
      try {
        const res = await apiFn(params)
        this.result = res.data.result
      } catch (e) { /* handled */ }
      this.loading = false
    }
  }
}
