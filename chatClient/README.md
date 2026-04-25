# cnode

> come on

## 两个账号同时演示（同一浏览器）

本项目的登录信息以前存到 `cookie/localStorage`，同域下多个标签页会互相覆盖，导致“刷新后变成同一个账号 / 收不到好友请求”等现象。

现在登录态改为按标签页隔离（`sessionStorage`），你可以直接开两个标签页分别登录；也可以用不同的 profile 参数固定隔离空间：

- `http://127.0.0.1:8080/#/login?p=A`
- `http://127.0.0.1:8080/#/login?p=B`

## 图片上传（保存到桌面）

本地上传接口为 `POST /api/v1/sys/upfile`，默认把图片保存到 `桌面/wechat-uploads/日期/`，并通过 `http://localhost:3333/uploads/...` 访问。

如需自定义目录，启动 `chatServer` 前设置环境变量：`WECHAT_UPLOAD_DIR`。

## Build Setup

``` bash
# install dependencies
npm install

# serve with hot reload at localhost:8080
npm run dev

# build for production with minification
npm run build

# build for production and view the bundle analyzer report
npm run build --report
```

For a detailed explanation on how things work, check out the [guide](http://vuejs-templates.github.io/webpack/) and [docs for vue-loader](http://vuejs.github.io/vue-loader).
