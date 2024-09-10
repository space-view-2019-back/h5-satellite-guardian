<template>
  <div class="bg-login h-full w-full bg-cover bg-center">
    <div
      class="relative top-1/2 ml-[8%] flex h-[459px] w-[460px] -translate-y-1/2 transform flex-col"
    >
      <h2 class="mb-[84px] text-4xl font-semibold text-[#e7eff9]">
        卫星一体化运控平台
      </h2>
      <div class="relative mb-9">
        <label
          class="pointer-events-none absolute left-6 top-2 text-sm text-[#8e8e8e]"
        >
          手机号
        </label>
        <InputText
          :invalid="mobileInvalid"
          class="h-[64px] w-full"
          size="small"
          v-model="mobile"
          @blur="mobileValid"
          @update:model-value="formatPhone"
        />
        <!--  -->
      </div>
      <div class="relative mb-16">
        <InputText
          class="h-[64px] w-full"
          size="small"
          v-model="smsCode"
          :invalid="smsCodeInvalid"
          @blur="smsCodeValid"
          :disabled="smsCodeDisabled"
          @update:model-value="inputSmsCode"
        />
        <label
          class="pointer-events-none absolute left-6 top-2 text-sm text-[#8e8e8e]"
        >
          验证码
        </label>
        <i
          v-show="smsCodeDisabled"
          class="pi pi-spin pi-spinner-dotted absolute left-1/2 top-5 -ml-3 inline-block transform"
          style="font-size: 20px; color: var(--PrimaryColor)"
        ></i>
        <Button
          class="sms-button"
          @click="toggle"
          size="small"
          :disabled="isCodeSent"
          :loading="sendLoading"
          :label="isCodeSent ? `${count}s后重试` : '获取验证码'"
        />
        <Popover ref="op" class="slide-verify-popover">
          <div class="flex w-full flex-col gap-4">
            <slide-verify
              :l="42"
              :r="10"
              :w="434"
              :h="155"
              :imgs="verify.imgs"
              slider-text="向右滑动"
              @success="onSuccess"
              @fail="onFail"
              @refresh="onRefresh"
              ref="verifyRef"
            />
            <p>{{ verify.msg }}</p>
          </div>
        </Popover>
      </div>
      <div class="flex h-6 items-center">
        <div class="h-px flex-1 bg-[#565656]"></div>
        <div class="mx-[10px] text-[#e7eff9]">或</div>
        <div class="h-px flex-1 bg-[#565656]"></div>
      </div>
      <Button class="ding-talk-button" label="钉钉登录" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { sendSmsCode } from '@/api/sat-basic/UserModel'
import router from '@/router'
import { useUserStore } from '@/store'
import ToastUtil from '@/utils/toastUtil'
import SlideVerify, { SlideVerifyInstance } from 'vue3-slide-verify'
import 'vue3-slide-verify/dist/style.css'
import { LocationQuery, useRoute } from 'vue-router'

const route = useRoute()
const userStore = useUserStore()

/** 解析 redirect 字符串 为 path 和  queryParams */
function parseRedirect(): {
  path: string
  queryParams: Record<string, string>
} {
  const query: LocationQuery = route.query
  const redirect = (query.redirect as string) ?? '/'

  const url = new URL(redirect, window.location.origin)
  const path = url.pathname
  const queryParams: Record<string, string> = {}

  url.searchParams.forEach((value, key) => {
    queryParams[key] = value
  })

  return { path, queryParams }
}

const op = ref()
const toggle = (event: MouseEvent) => {
  if (mobileValid()) {
    ToastUtil.error('手机号格式不正确')
    return
  }
  op.value.toggle(event)
}

/**
 * 获取验证码
 */
const mobile = ref('')
const rawPhone = ref('')
const isCodeSent = ref(false)
const count = ref(60)
const sendLoading = ref(false)
const getVerificationCode = async () => {
  sendLoading.value = true
  const phone = mobile.value.replace(/\s+/g, '')
  sendSmsCode(phone)
    .then(() => {
      ToastUtil.success('验证码发送成功')
      isCodeSent.value = true
      const timer = setInterval(() => {
        count.value--
        if (count.value <= 0) {
          clearInterval(timer)
          isCodeSent.value = false
          count.value = 60
        }
      }, 1000)
      setTimeout(() => {
        op.value.hide()
      }, 500)
    })
    .catch(() => {
      verifyRef.value?.refresh()
    })
    .finally(() => {
      sendLoading.value = false
    })
}

/**
 * 表单验证
 */
const mobileInvalid = ref(false)
const mobileValid = () => {
  mobileInvalid.value = !/^1\d{2} \d{4} \d{4}$/.test(mobile.value)
  return mobileInvalid.value
}
const smsCodeInvalid = ref(false)
const smsCodeValid = () => {
  smsCodeInvalid.value = !/^\d{6}$/.test(smsCode.value)
  return smsCodeInvalid.value
}

/**
 * 手机号输入事件
 */
const formatPhone = (e: undefined | string) => {
  if (!e) {
    mobile.value = ''
    rawPhone.value = ''
    return
  }
  if (e.replace(/\s+/g, '').length > 11) {
    ToastUtil.error('手机号格式不正确')
    return
  }
  // 删除所有的非数字字符
  const cleaned = e.replace(/\D/g, '')

  // 分割成不同的块
  const match = cleaned.match(/^(\d{0,3})(\d{0,4})(\d{0,4})$/)

  if (match) {
    rawPhone.value = cleaned
    mobile.value = `${match[1]} ${match[2]} ${match[3]}`.trim()
  } else {
    mobile.value = rawPhone.value
  }
}
/**
 * 登录
 */
const smsCode = ref('')
const smsCodeDisabled = ref(false)
const inputSmsCode = async (e: undefined | string) => {
  if (e && e.length === 6 && !mobileValid()) {
    console.log('登录')
    smsCodeDisabled.value = true
    await login()
  }
}

/**
 * 验证码滑块
 */
const verify = ref({
  msg: '',
  imgs: [] as string[],
})
const verifyRef = ref<SlideVerifyInstance>()
onMounted(() => {
  verifyRef.value?.refresh()
})

const onSuccess = async () => {
  verify.value.msg = '验证成功'
  await getVerificationCode()
}

initVerifyImgs()

function initVerifyImgs() {
  const picNum = 42
  const images = import.meta.glob('@/assets/verify/*.jpg')

  for (let i = 1; i <= picNum; i++) {
    const imgPath = `/src/assets/verify/${i}.jpg`
    if (images[imgPath]) {
      images[imgPath]().then((mod: any) => {
        verify.value.imgs.push(mod.default)
      })
    }
  }
}
const onFail = () => {
  verify.value.msg = '验证失败'
}
const onRefresh = () => {
  verify.value.msg = ''
}

const loading = ref(false)
const login = async () => {
  loading.value = true
  const phone = mobile.value.replace(/\s+/g, '')
  userStore
    .login(phone, smsCode.value)
    .then(() => {
      const { path, queryParams } = parseRedirect()
      router.push({ path: path, query: queryParams })
      ToastUtil.success('登录成功')
    })
    .catch(() => {})
    .finally(() => {
      loading.value = false
      smsCodeDisabled.value = false
    })
}
</script>
<style lang="css">
.slide-verify-popover {
  left: 8% !important;
  width: 460px !important;
  transform: translateY(8px);
}
</style>
<style lang="scss" scoped>
@keyframes spin {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}

.bg-login {
  background-image: linear-gradient(
      72.44deg,
      rgb(10 11 12 / 85%) 24.2%,
      rgb(10 11 12 / 76.5%) 50.98%,
      rgb(13 14 19 / 68%) 70.24%,
      rgb(34 40 53 / 51%) 100%
    ),
    url('@/assets/images/login-bg.png');

  :deep(.p-inputtext) {
    padding: 32px 180px 6px 22px !important;
    font-size: 16px;
    color: #e7eff9;
    border-radius: 24px;
  }

  .sms-button {
    position: absolute;
    right: 24px;
    bottom: 8px;
    height: 24px;
    padding: 0;
    color: var(--PrimaryColor) !important;
    background-color: transparent !important;
    border: none !important;

    &:hover {
      color: #c9fff8 !important;
    }

    &[data-p-disabled='true'] {
      cursor: not-allowed;
    }
  }

  .ding-talk-button {
    height: 64px;
    margin-top: 24px;
    font-size: 14px;
    color: #e7eff9 !important;
    background-color: #25282c !important;
    border: unset !important;
    border-radius: 48px;

    &:hover {
      background-color: #3b3e42 !important;
    }
  }
}
</style>
