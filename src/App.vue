<script setup lang="ts">
import ToastComponent from '@/components/ToastComponent.vue'
import { useToast } from '@/composables/useToast'

const { toast, hideToast } = useToast()
</script>

<template>
  <RouterView />
  <ToastComponent v-bind="toast" @close="hideToast" />
</template>
