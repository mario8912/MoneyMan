<script setup lang="ts">
import { computed } from 'vue'
import { ToastType } from '@/composables/useToast'

// TIPOS
interface ToastProps {
  visible: boolean
  message: string
  type?: ToastType
  title?: string
}

// PROPS Y EVENTOS
const props = withDefaults(defineProps<ToastProps>(), {
  type: ToastType.Info,
})

const emit = defineEmits<{ close: [] }>()

const toastTitle = computed(() => props.title ?? 'Alert')
</script>

<template>
  <div class="toast-container position-fixed top-0 end-0 p-3">
    <Transition name="toast-fade">
      <div
        v-if="visible"
        class="toast show shadow"
        :role="type === ToastType.Danger ? 'alert' : 'status'"
        :aria-live="type === ToastType.Danger ? 'assertive' : 'polite'"
        aria-atomic="true"
      >
        <div class="toast-header">
          <span class="rounded me-2" :class="`bg-${type}`" style="width: 20px; height: 20px"></span>

          <strong class="me-auto">{{ toastTitle }}</strong>

          <small class="text-body-secondary">Ahora</small>

          <button
            type="button"
            class="btn-close ms-2"
            aria-label="Close"
            @click="emit('close')"
          ></button>
        </div>

        <div class="toast-body">
          {{ message }}
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.toast-container {
  z-index: 1080;
}

.toast-fade-enter-active,
.toast-fade-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}

.toast-fade-enter-from,
.toast-fade-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}
</style>
