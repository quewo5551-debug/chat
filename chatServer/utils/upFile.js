// 上传文件的配置
const { formatDate, randomName } = require('./index')
const fs = require('fs')
const multer = require('multer')
const path = require('path')
const { UPLOAD_DIR } = require('./config')
const storage = multer.diskStorage({
  /**设置上传路径，跨可以使用函数或者字符串来设置 */
  destination(req, file, cb) {
    const date = formatDate(new Date(), false)
    const dateDir = path.join(UPLOAD_DIR, date)
    try {
      fs.mkdirSync(dateDir, { recursive: true })
    } catch (e) {}
    cb(null, dateDir)
  },
  // 重命名文件
  filename(req, file, cb) {
    cb(null, file.fieldname + '-' + randomName() + '-' + file.originalname)
  }
})

/**
 * multer使用可以参考以下：
 * 1. https://www.npmjs.com/package/multer
 * 2. https://www.jianshu.com/p/42714ca7b6ce
 */

const uploadFile = multer({
  storage
})

module.exports = {
  uploadFile
}
