<template>
  <div class="form-item flex items-center">
    <label for="name" :class="[`mr-${props.interval}`]" class="text-xs">
      {{ props.label }}
    </label>
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
type Pops = {
  label: string
  interval?: number | string
}
const props = withDefaults(defineProps<Pops>(), {
  label: '',
  interval: 3,
})
</script>

<style scoped lang="scss"></style>
