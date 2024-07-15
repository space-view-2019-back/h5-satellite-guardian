<template>
  <section>
    <router-view>
      <template #default="{ Component, route }">
        <transition
          enter-active-class="animate__animated animate__fadeIn"
          mode="out-in"
        >
          <component :is="Component" :key="route.path" />
        </transition>
      </template>
    </router-view>
  </section>
</template>

<script setup lang="ts"></script>
