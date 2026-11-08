import { ref, readonly } from 'vue'

// TIPOS

enum ToastType {
  Success = 'success',
  Danger = 'danger',
  Warning = 'warning',
  Info = 'info',
}

interface ToastState {
  visible: boolean
  message: string
  type: ToastType
  title?: string
}

// ESTADO GLOBAL
const toast = ref<ToastState>({
  visible: false,
  message: '',
  type: ToastType.Info,
})

let timeoutId: ReturnType<typeof setTimeout> | undefined

export { ToastType }

// COMPOSABLE
export function useToast() {
  function showToast(
    message: string,
    type: ToastType = ToastType.Info,
    title?: string,
    duration = 4000,
  ) {
    hideToast()

    toast.value = {
      visible: true,
      message,
      type,
      title,
    }

    if (duration > 0) {
      timeoutId = setTimeout(hideToast, duration)
    }
  }

  function hideToast() {
    if (timeoutId !== undefined) {
      clearTimeout(timeoutId)
      timeoutId = undefined
    }

    toast.value.visible = false
  }

  return {
    toast: readonly(toast),
    showToast,
    hideToast,
  }
}
