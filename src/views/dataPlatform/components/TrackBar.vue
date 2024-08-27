<template>
  <div class="track-bar">
    <Button class="play-button" @click="isPaly = !isPaly">
      <svg-icon size="32px" :icon-class="isPaly ? 'pause' : 'play'" />
    </Button>
    <Button
      text
      class="repeat-button"
      :class="{ 'is-repeat': isRepeat }"
      @click="isRepeat = !isRepeat"
    >
      <svg-icon
        size="16px"
        icon-class="repeat"
        :color="isRepeat ? '#8e8e8e' : '#29282d'"
      />
    </Button>
    <div class="speed-button">
      <div class="speed-select flex justify-center">
        <Slider orientation="vertical" v-model="value" class="mt-2 h-10" />
      </div>
      <svg-icon size="20px" icon-class="speed" />
    </div>
    <div class="time-select">
      <Slider v-model="value" />
      <span class="time-select-text select-none">07 AUG 2024 09:38:26 UTC</span>
    </div>
    <Button
      @click="closeTrackBar"
      icon="pi pi-times"
      text
      rounded
      class="close-button"
    />
  </div>
</template>

<script lang="ts" setup>
import EventBus from '@/utils/eventbus'

const value = ref(0)
const isPaly = ref(false)
const isRepeat = ref(false)

const closeTrackBar = () => {
  EventBus.$emit('showTrackBar', false)
}
</script>

<style lang="scss" scoped>
.track-bar {
  position: absolute;
  bottom: 16px;
  left: 50%;
  z-index: 10;
  display: flex;
  gap: 12px;
  align-items: center;
  width: 50%;
  height: 32px;
  background-color: #8e8e8e;
  border-radius: 26px;
  transform: translateX(-50%);

  .play-button {
    padding: 0;
    margin-left: -2px;
    background-color: unset !important;
    border: unset !important;
  }

  .repeat-button {
    padding: 8px;
    background-color: transparent !important;
    border: unset !important;
    border-radius: 50% !important;
  }

  .is-repeat {
    background-color: #29282d !important;
    border-radius: 50% !important;
  }

  .speed-button {
    position: relative;
    width: 20px;
    height: 20px;

    .svg-icon {
      position: absolute;
      bottom: 0;
      left: 0;
      z-index: 9;
    }

    .speed-select {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background-color: #fff;
      border-radius: 10px;
      transition: height 0.3s;

      :deep(.p-slider-vertical) {
        min-height: 20px !important;

        .p-slider-handle {
          width: 7px !important;
          height: 7px !important;
          margin-bottom: -4px !important;
          margin-left: -3px !important;
          background-color: #29282d;

          &:focus-visible {
            outline: 3px solid rgba($color: #29282d, $alpha: 20%);
            outline-offset: 0;
          }
        }

        .p-slider-range {
          background-color: transparent !important;
        }
      }

      :deep(.p-slider) {
        --p-slider-track-size: 1px;

        &::after,
        &::before {
          display: none;
        }
      }
    }

    &:hover .speed-select {
      height: 76px;
    }
  }

  .time-select {
    display: flex;
    flex: 1;
    flex-direction: column;

    :deep(.p-slider) {
      position: relative;
      height: 4px;
      cursor: pointer;
      background-color: #d9d9d9;
      border-radius: 2px !important;

      &::before {
        display: none;
      }

      &::after {
        display: none;
      }

      .p-slider-range {
        background-color: #29282d !important;
      }

      .p-slider-handle {
        display: none;
      }
    }

    .time-select-text {
      margin-bottom: -4px;
      color: #29282d;
      letter-spacing: normal;
    }
  }

  .close-button {
    color: #29282d;

    &:hover {
      color: #1a191d;
    }
  }
}
</style>
