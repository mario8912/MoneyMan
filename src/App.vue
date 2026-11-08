<script setup lang="ts">
import ToastComponent from '@/components/ToastComponent.vue'
import AppSideBar from '@/components/layout/AppSideBar.vue'
import { useToast } from '@/composables/useToast'
import { useAuthStore } from '@/stores/useAuthStore'
import { RouterView } from 'vue-router'
import { useRouter } from 'vue-router'
import { computed } from 'vue'

const { toast, hideToast } = useToast()

const authStore = useAuthStore()
authStore.init()

const router = useRouter()
const isLoginView = computed(() => router.currentRoute.value?.name == 'login')
</script>

<template>
  <RouterView />
  <AppSideBar v-if="!isLoginView" />
  <ToastComponent v-bind="toast" @close="hideToast" />
</template>
