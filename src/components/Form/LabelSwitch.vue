<template>
  <div
    class="label-switch flex items-center"
    :style="{ width: width }"
    @click="change"
  >
    <div class="label text-10" :class="{ 'show-label': isOpen }">
      {{ props.activeLabel }}
    </div>
    <div class="circle" :class="{ active: isOpen }"></div>
    <div class="label text-10 text-right" :class="{ 'show-label': !isOpen }">
      {{ props.inactiveLabel }}
    </div>
  </div>
</template>

<script setup lang="ts">
type PropsType = {
  modelValue: boolean
  activeLabel?: string
  inactiveLabel?: string
  width?: string | number
}

const props = withDefaults(defineProps<PropsType>(), {
  modelValue: true,
  activeLabel: '创建时间',
  inactiveLabel: '星上时间',
  width: '76px',
})

const Emits = defineEmits(['update:modelValue'])

const isOpen = ref(true)

const change = () => {
  isOpen.value = !isOpen.value
  Emits('update:modelValue', isOpen.value)
}

watch(
  [() => props.modelValue],
  () => {
    isOpen.value = props.modelValue
  },
  { immediate: true }
)
</script>

<style scoped lang="scss">
.label-switch {
  position: relative;
  padding: 2px 4px;
  cursor: pointer;
  user-select: none;
  background-color: var(--label-switch-background);
  border-radius: 24px;

  .circle {
    position: absolute;
    top: 50%;
    left: 4px;
    width: 20px;
    height: 20px;
    background-color: var(--PrimaryColor);
    border-radius: 50%;
    transition: all 0.3s ease;
    transform: translateY(-50%);
  }

  .active {
    left: calc(100% - 24px);
    transition: all 0.3s ease;
  }

  .label {
    width: 0;
    height: 0;
    min-height: 16px;
    overflow: hidden;
    opacity: 0;
    transition: opacity 1s ease;
  }

  .show-label {
    width: 100%;
    height: auto;
    overflow: hidden;
    // 禁止换行
    white-space: nowrap;
    opacity: 1;
    transition: opacity 1s ease;
  }
}
</style>
