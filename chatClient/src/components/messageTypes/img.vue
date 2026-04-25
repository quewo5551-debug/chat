<template>
  <div class="message-type__img">
    <img
      v-if="message && message.message"
      height="200"
      style="cursor: zoom-in"
      :style="{ opacity: imgLoading ? 0 : 1 }"
      :src="message.message"
      alt="图片加载失败"
      @load="load"
      @click="setshowPicturePreview(true)"
      @error="imgError"
    >
    <div v-if="imgLoading" class="img-loading-tips"></div>
    <div v-if="imgLoadError || message.uploadError" class="all0 img-cover error">图片加载失败</div>
    <div v-if="message.uploading && !message.uploadPercent" class="all0 img-cover">图片上传中...</div>
    <div v-if="message.uploadPercent" class="all0 img-cover progress">
    <!-- <div class="all0 img-cover progress"> -->
      <div class="content">
        <el-progress :width="50" type="circle" :percentage="message.uploadPercent"></el-progress>
        <!-- <el-progress :width="50" type="circle" :percentage="23"></el-progress> -->
      </div>
    </div>
    <transition name="fade">
      <picture-preview
        v-if="showPicturePreview"
        :current-img="message.message"
        :img-list="imgUrlList"
        @setshow="setshowPicturePreview"
      />
    </transition>
  </div>
</template>

<script>
import './../../../static/iconfont/iconfont.css'
import './../../../static/css/animation.scss'
import picturePreview from '@/components/picturePreview'
export default {
  props: ['message', 'imgTypeMsgList'],
  data() {
    return {
      showPicturePreview: false,
      imgLoading: true,
      imgLoadError: false
    }
  },
  computed: {
    imgUrlList() {
      return (this.imgTypeMsgList || []).map(item => item.message)
    }
  },
  watch: {
    'message.message': {
      handler(url) {
        this.imgLoading = true
        this.imgLoadError = false
        if (!url) {
          this.imgLoading = false
          return
        }
        const img = new Image()
        img.onload = () => {
          this.imgLoading = false
        }
        img.onerror = () => {
          this.imgLoading = false
          this.imgLoadError = true
        }
        img.src = url
      },
      immediate: true
    }
  },
  methods: {
    setshowPicturePreview(flag) {
      this.showPicturePreview = flag
    },
    load() {
      this.imgLoading = false
    },
    imgError() {
      this.imgLoading = false
      this.imgLoadError = true
    }
  },
  components: {
    picturePreview
  }
}
</script>

<style lang="scss">
.message-type__img {
  position: relative;
  img {
    background-color: #f2f2f2;
    transition: opacity .15s ease-out;
  }
  .img-cover {
    display: flex;
    position: absolute;
    justify-content: center;
    align-items: center;
    background-color: rgba(0, 0, 0, .2);
    color: #fff;
    &.error {
      background-color: rgba(0, 0, 0, .45);
    }
    &.progress {
      .content {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        height: 100%;
        padding: 5px;
        .el-progress {
          // flex: 1;
          .el-progress__text {
            color: #fff;
          }
        }
      }
    }
  }
}
</style>
