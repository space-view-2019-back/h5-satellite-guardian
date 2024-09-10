<template>
  <div>
    <Dialog
      v-model:visible="visible"
      modal
      :style="{ width: '40%' }"
      contentClass="upload-dialog"
      :showHeader="false"
    >
      <div class="upload-main">
        <FileUpload
          url="/"
          @upload="onTemplatedUpload"
          :multiple="true"
          accept=".dat"
          @select="onSelectedFiles"
          ref="fileUpload"
        >
          <template #header="{ chooseCallback }">
            <div
              class="upload-herder flex flex-1 flex-wrap items-center justify-between"
            >
              <div class="icons flex w-full items-center">
                <Button
                  icon="pi file"
                  rounded
                  outlined
                  severity="secondary"
                  id="upload-file"
                  @click="chooseCallback()"
                >
                  <svg-icon icon-class="file" size="10px" color="#e7eff9" />
                </Button>
                <Button
                  @click="uploadEvent"
                  icon="pi file"
                  rounded
                  outlined
                  severity="success"
                >
                  <svg-icon icon-class="arrow-up" size="16px" color="#a9dfd8" />
                </Button>
                <Button
                  icon="pi file"
                  rounded
                  outlined
                  severity="secondary"
                  @click="cancelUpload"
                >
                  <svg-icon icon-class="cancel" size="16px" color="#ff7e78" />
                </Button>

                <div
                  class="flex flex-1 cursor-pointer items-center justify-end"
                  @click="visible = false"
                >
                  <svg-icon icon-class="cancel" size="20px" color="#8e8e8e" />
                </div>
              </div>
              <ProgressBar
                :value="totalSizePercent"
                :showValue="false"
                class="md:w-20rem h-1 w-full md:ml-auto"
              >
                <span class="whitespace-nowrap">{{ totalSize }}B / 1Mb</span>
              </ProgressBar>
            </div>
          </template>
          <template #content="{ removeFileCallback }">
            <div class="upload-list" v-if="files.length > 0">
              <div
                class="item flex items-center"
                v-for="(file, index) of files"
                :key="file.name + file.size + Date.now()"
              >
                <div class="file flex items-center">
                  <div class="info w-full">
                    <div
                      class="name overflow-hidden text-ellipsis whitespace-nowrap"
                    >
                      {{ file.name }}
                    </div>
                    <div class="size text-10">
                      {{ formatSize(file.size) }}
                    </div>
                  </div>
                  <div
                    class="upload-status wait"
                    v-if="file.uploadStatus == '待上传'"
                  >
                    待上传
                  </div>
                  <div
                    class="upload-status success"
                    v-else-if="file.uploadStatus == '上传成功'"
                  >
                    上传成功
                  </div>
                  <div class="upload-status error" v-else>上传失败</div>
                </div>
                <div class="clone flex h-full flex-1 items-center justify-end">
                  <span
                    class="remove-file flex cursor-pointer items-center"
                    @click="removeFile(index, removeFileCallback)"
                  >
                    <svg-icon icon-class="cancel" size="20px" color="#ff7e78" />
                  </span>
                </div>
              </div>
            </div>
            <div class="empty flex flex-col items-center" v-else>
              <svg-icon icon-class="upload-icon" size="64px" color="#e7eff9" />
              <div class="empty-text flex items-center">
                将文件拖到此处，或
                <div @click="showFiles">点击上传</div>
              </div>
            </div>
          </template>
        </FileUpload>
      </div>
    </Dialog>
  </div>
</template>

<script setup lang="ts">
import { uploadFileApi } from '@/api/sat-ais-monitor/index'
import SvgIcon from '@/components/SvgIcon/index.vue'
import { chartLoading, chartOptions } from '@/config/index'
import Bus from '@/utils/eventbus'
import ToastUtil from '@/utils/toastUtil'

const visible = ref(false)
const rowData = ref({
  id: '',
  sateName: '',
  fileName: '',
})

// 生命周期钩子，用于设置事件监听器
onMounted(() => {
  // 接受查询参数
  Bus.$on('openFileUpload', (query: any) => {
    visible.value = true
  })
})

const totalSize = ref(0)
const totalSizePercent = ref(0)
const files = ref<any[]>([])

/**
 * 处理文件选择事件
 * @param event - 文件选择事件
 */
const onSelectedFiles = (event: any) => {
  files.value = event.files.map((i: any) => {
    if (i.uploadStatus == '上传成功') {
      return i
    }
    // @ts-ignore
    i.uploadStatus = '待上传'
    return i
  })
}

/**
 * 触发文件上传过程
 * @param callback - 上传回调函数
 */
const uploadEvent = async () => {
  totalSizePercent.value = totalSize.value / 10
  await uploadFile()
}

// 终止上传
const setCancel = (cancelFn: () => void) => {
  if (cancelFn) {
    cancel = cancelFn
  }
}

const fileUpload = ref()
watch([() => visible.value], () => {
  removeAllFile()
})

/**
 * 移除所有文件
 */
const removeAllFile = () => {
  for (let i = 0; i < document.querySelectorAll('.remove-file').length; i++) {
    const element = document.querySelector('.remove-file') as HTMLElement
    if (element) {
      element.click()
    }
  }
}

/**
 * 取消上传事件
 */
let cancel: () => void | undefined
const cancelUpload = () => {
  if (cancel) {
    cancel()
    files.value = files.value.map((file) => {
      if (file.uploadStatus == '上传成功') {
        return file
      }
      file.uploadStatus = '上传失败'
      return file
    })
    totalSizePercent.value = 0
  }
}

/**
 * 处理文件上传事件
 */
const uploadFile = () => {
  if (!files.value.filter((i) => i.uploadStatus != '上传成功').length) {
    return
  }
  const formData = new FormData()
  files.value
    .filter((i) => i.uploadStatus != '上传成功')
    .forEach((file) => {
      formData.append('file', file)
    })
  totalSizePercent.value = 10
  uploadFileApi(formData, setCancel)
    .then((res) => {
      if (res.status) {
        ToastUtil.success('上传成功')
        files.value = files.value.map((file) => {
          file.uploadStatus = '上传成功'
          return file
        })
        // @ts-ignore
        cancel = null
        totalSizePercent.value = 100
      }
    })
    .catch((error) => {
      files.value = files.value.map((file) => {
        if (file.uploadStatus == '上传成功') {
          return file
        }
        file.uploadStatus = '上传失败'
        return file
      })
      totalSizePercent.value = 0
    })
}

/**
 * 处理文件上传成功事件
 */
const onTemplatedUpload = () => {
  ToastUtil.success('上传成功')
}

/**
 * 将文件大小格式化为人类可读格式
 * @param bytes - 文件大小（字节）
 * @returns 格式化后的文件大小字符串
 */
const formatSize = (bytes: number) => {
  const k = 1024
  const dm = 3
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']
  if (bytes === 0) {
    return `0 ${sizes[0]}`
  }

  const i = Math.floor(Math.log(bytes) / Math.log(k))
  const formattedSize = parseFloat((bytes / Math.pow(k, i)).toFixed(dm))

  return `${formattedSize} ${sizes[i]}`
}

/**
 * 触发文件选择对话框
 */
const showFiles = () => {
  const file = document.querySelector('#upload-file') as HTMLElement
  if (file) {
    file.click()
  }
}

/**
 * 移除上传文件
 */
const removeFile = (
  index: number,
  removeFileCallback: (index: number) => void
) => {
  removeFileCallback(index)
  const file = files.value[index]
  if (file) {
    totalSize.value -= parseInt(formatSize(file.size))
    totalSizePercent.value = totalSize.value / 10
    files.value.splice(index, 1)
  }
  if (!files.value.length) {
    totalSizePercent.value = 0
  }
}

// 在组件卸载时清理事件监听器
onBeforeUnmount(() => {
  Bus.$off('openFileUpload')
})
</script>

<style lang="scss">
.upload-dialog {
  padding: 0 !important;

  .p-fileupload-header {
    padding: 0 !important;
  }

  .p-fileupload-advanced {
    border-radius: 12px !important;
  }

  .upload-herder {
    padding: 24px;
  }

  .icons {
    margin-bottom: 12px;

    & > button {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      margin-right: 8px;
      cursor: pointer;
      border: 0.5px solid #565656;
      border-radius: 50%;

      &:nth-child(2) {
        border-color: #a9dfd8;

        &:hover {
          border-color: #c2fff7 !important;
        }
      }

      &:nth-child(3) {
        border-color: #ff7e78;

        &:hover {
          border-color: #df908c !important;
        }
      }
    }
  }

  .p-progressbar {
    height: 5px;
    margin-top: 7px;
  }

  .p-progressbar-value {
    background-color: var(--PrimaryColor);
  }

  .p-fileupload-content {
    padding: 24px;
    padding-top: 0;
    margin-top: 20px;
    // padding-bottom: 78px;
  }

  .empty {
    height: 178px;

    .empty-text {
      margin-top: 16px;

      div {
        color: #a9dfd8;
        cursor: pointer;
      }
    }
  }

  .upload-list {
    width: 100%;
    height: 178px;
    max-height: 178px;
    overflow-y: auto;

    .item {
      margin-bottom: 16px;
    }

    .file {
      min-width: 30%;
      max-width: 80%;

      .info {
        width: 100%;

        .name {
          width: auto;
          font-size: 12px;
          font-style: normal;
          color: #e7eff9;
        }
      }
    }

    .upload-status {
      height: 20px;
      padding: 4px 6px;
      margin-left: 12px;
      line-height: 9px;
      white-space: nowrap;
      border-radius: 4px;

      &.error {
        color: #ff7e78;
        background-color: #db4f4f3f;
        border: 1px solid #ff7e78;
      }

      &.wait {
        color: #fcb859;
        background: rgb(252 184 89 / 12%);
        border: 1px solid #fcb859;
      }

      &.success {
        color: #a9dfd8;
        background: rgb(169 223 216 / 12%);
        border: 1px solid #a9dfd8;
      }
    }

    .size {
      margin-top: 4px;
      color: #8e8e8e;
    }

    .clone {
      height: 36px;
      line-height: 36px;
    }
  }
}
</style>
