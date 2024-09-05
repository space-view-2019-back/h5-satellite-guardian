<template>
  <div class="form-item flex items-center">
    <label
      for="name"
      :class="className"
      class="text-xs"
      :style="{ marginRight: props.offset + 'px' }"
    >
      {{ props.label }}
    </label>
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
type Pops = {
  label: string
  className?: string
  offset?: number | string
}
const props = withDefaults(defineProps<Pops>(), {
  label: '',
  offset: 0,
  className: '',
})
</script>

<style scoped lang="scss"></style>
