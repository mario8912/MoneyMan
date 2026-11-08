<script setup lang="ts">
import { ref, computed } from 'vue'
import { supabase } from '@/lib/supabaseClient'
import { useToast, ToastType } from '@/composables/useToast'
import { useRouter } from 'vue-router'

const router = useRouter()

interface LoginForm {
  email: string
  password: string
  confirmPassword?: string
}

const loginForm = ref<LoginForm>({
  email: '',
  password: '',
  confirmPassword: '',
})

const newAccount = ref<boolean>(false)

const canLogin = computed(() => {
  return loginForm.value.email !== '' && loginForm.value.password !== ''
})

async function handleLogin() {
  if (!loginForm.value.email || !loginForm.value.password) {
    alert('Please enter both email and password.')
    return
  }

  if (newAccount.value) {
    await createAccount()
  } else {
    await login()
  }
}

async function login() {
  const { error } = await supabase.auth.signInWithPassword({
    email: loginForm.value.email,
    password: loginForm.value.password,
  })

  if (error) {
    console.error('Error logging in:', error)
    useToast().showToast(
      'Error logging in. Please check your credentials.',
      ToastType.Danger,
      'Incorrect credentials',
    )

    return
  }

  router.push({ name: 'not-found' })
}

async function createAccount() {
  if (loginForm.value.password !== loginForm.value.confirmPassword) {
    useToast().showToast(
      'Passwords do not match. Please try again.',
      ToastType.Danger,
      'Incorrect credentials',
    )

    return
  }

  const { error } = await supabase.auth.signUp({
    email: loginForm.value.email,
    password: loginForm.value.password,
  })

  if (error) {
    console.error('Error creating account:', error)
    useToast().showToast('Error creating account. Please try again.', ToastType.Danger, 'Error')
  } else {
    useToast().showToast('Account created successfully!', ToastType.Success, 'Account Created')
    newAccount.value = false
    CleanForm()
  }
}

function CleanForm() {
  loginForm.value.email = ''
  loginForm.value.password = ''
  loginForm.value.confirmPassword = ''
}
</script>

<template>
  <div class="min-vh-100 d-flex align-items-center justify-content-center px-4">
    <div class="w-100 p-4 px-3 border rounded" style="max-width: 400px">
      <h1 class="text-center mb-4">{{ newAccount ? 'Create Account' : 'Log In' }}</h1>

      <form @submit.prevent="handleLogin">
        <div class="mb-2">
          <label for="email" class="form-label">Email address</label>
          <input
            type="email"
            class="form-control"
            id="email"
            placeholder="Enter email"
            v-model="loginForm.email"
          />
        </div>

        <div class="mb-2">
          <label for="password" class="form-label">Password</label>
          <input
            type="password"
            class="form-control"
            id="password"
            placeholder="Password"
            v-model="loginForm.password"
          />
        </div>

        <div
          class="confirm-password"
          :class="{ 'is-open': newAccount }"
          :inert="!newAccount"
          :aria-hidden="!newAccount"
        >
          <div class="confirm-password-content">
            <div class="pb-2">
              <label for="confirmPassword" class="form-label"> Confirm Password </label>
              <input
                type="password"
                class="form-control"
                id="confirmPassword"
                placeholder="Confirm Password"
                v-model="loginForm.confirmPassword"
              />
            </div>
          </div>
        </div>

        <button type="submit" class="btn btn-primary w-100 mt-1" :disabled="!canLogin">
          {{ newAccount ? 'Create Account' : 'Log In' }}
        </button>
      </form>

      <div class="form-check mt-3">
        <label for="createAccountCheckbox" class="form-check-label"> New account </label>
        <input
          type="checkbox"
          id="createAccountCheckbox"
          class="form-check-input"
          v-model="newAccount"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.confirm-password {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.3s ease;
}

.confirm-password.is-open {
  grid-template-rows: 1fr;
}

.confirm-password-content {
  min-height: 0;
  overflow: hidden;
  opacity: 0;
  transform: translateY(-8px);
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
}

.confirm-password.is-open .confirm-password-content {
  opacity: 1;
  transform: translateY(0);
}
</style>
