<template>
  <div class="bg-login h-full w-full bg-cover bg-center">
    <div
      class="relative top-1/2 ml-[8%] flex h-[459px] -translate-y-1/2 transform flex-col"
      :class="{ 'w-[365px]': isMobile, 'w-[460px]': !isMobile }"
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
          v-show="loading"
          class="pi pi-spin pi-spinner-dotted absolute left-1/2 top-5 -ml-3 inline-block transform"
          style="font-size: 20px; color: var(--PrimaryColor)"
        ></i>
        <Button
          id="get-code-button"
          class="sms-button"
          size="small"
          :disabled="isCodeSent"
          :loading="sendLoading"
          :label="isCodeSent ? `${count}s后重试` : '获取验证码'"
        />
      </div>
      <!-- 阿里云验证码容器 -->
      <div id="captcha-element" style="display: none"></div>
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
import { reCaptcha } from '@/api/sat-basic/UserModel'
import router from '@/router'
import { useUserStore } from '@/store'
import ToastUtil from '@/utils/toastUtil'
import { LocationQuery, useRoute } from 'vue-router'

// 阿里云验证码全局类型声明
declare global {
  interface Window {
    initAliyunCaptcha: (config: any) => void
    AliyunCaptchaConfig: {
      region: string
      prefix: string
    }
  }
}

const isMobile = ref(false)
onMounted(() => {
  isMobile.value = window.innerWidth < 768
  // 初始化阿里云验证码
  initAliyunCaptcha()
})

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

/**
 * 获取验证码
 */
const mobile = ref('')
const rawPhone = ref('')
const isCodeSent = ref(false)
const count = ref(60)
const sendLoading = ref(false)
const authCode = ref('')
const smsCodeDisabled = ref(false)

// 阿里云验证码实例
const aliyunCaptchaInstance = ref<any>(null)

/**
 * 初始化阿里云验证码
 */
const initAliyunCaptcha = () => {
  // 检查全局方法是否存在
  if (!window.initAliyunCaptcha) {
    console.error('阿里云验证码 SDK 未加载')
    return
  }

  window.initAliyunCaptcha({
    SceneId: '189ir68p',
    mode: 'popup',
    element: '#captcha-element',
    button: '#get-code-button',
    slideStyle: {
      width: 360,
      height: 40,
    },
    success: (captchaVerifyParam: string) => {
      console.log('验证成功')
      // 验证成功后的回调
      handleCaptchaSuccess(captchaVerifyParam)
    },
    fail: (result: any) => {
      console.error('验证失败:', result)
      sendLoading.value = false
    },
    getInstance: (instance: any) => {
      aliyunCaptchaInstance.value = instance
    },
  })
}

/**
 * 处理验证码验证成功
 * @param captchaVerifyParam - 阿里云验证码验签参数
 */
const handleCaptchaSuccess = async (captchaVerifyParam: string) => {
  try {
    smsCodeDisabled.value = true
    const phone = mobile.value.replace(/\s+/g, '')
    const { status, info } = await reCaptcha(phone, captchaVerifyParam)
    if (status) {
      smsCodeDisabled.value = false
      authCode.value = info
      ToastUtil.success('验证码发送成功')
      isCodeSent.value = true
      startCountdown()
    }
  } catch (error) {
    console.error('获取验证码失败:', error)
  } finally {
    sendLoading.value = false
  }
}

/**
 * 开始倒计时
 * 启动60秒倒计时，用于限制验证码重发频率
 */
const startCountdown = () => {
  const timer = setInterval(() => {
    count.value--
    if (count.value <= 0) {
      clearInterval(timer)
      isCodeSent.value = false
      count.value = 60
    }
  }, 1000)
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
const inputSmsCode = async (e: undefined | string) => {
  if (e && e.length === 6 && !mobileValid()) {
    console.log('登录')
    smsCodeDisabled.value = true
    await login()
  }
}

const loading = ref(false)
const login = async () => {
  loading.value = true
  const phone = mobile.value.replace(/\s+/g, '')
  userStore
    .login(phone, smsCode.value, authCode.value)
    .then(() => {
      const { path, queryParams } = parseRedirect()
      router.push('/vehicleMonitor')
      ToastUtil.success('登录成功')
    })
    .catch(() => {
      count.value = 0
    })
    .finally(() => {
      loading.value = false
      smsCodeDisabled.value = false
    })
}
</script>
<style lang="css">
/* 阿里云验证码弹出层样式调整 */
.aliyunCaptcha-slider-wrap {
  z-index: 9999 !important;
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
