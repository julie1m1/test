const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true
})

// vue.config.js
module.exports = {
  publicPath: process.env.NODE_ENV === 'production'
    ? '/test/'  // 生产环境路径
    : '/'            // 开发环境路径
}