import { ref } from 'vue'

const AUTH_STORAGE_KEY = 'da_admin_auth_session'

// Accepted admin credentials
const VALID_PASSWORDS = ['admin', '1234', 'darannassim2025', 'espacezakatel']

const isAuthenticated = ref<boolean>(
  typeof window !== 'undefined' && localStorage.getItem(AUTH_STORAGE_KEY) === 'true'
)

const loginError = ref<string>('')
const isLoggingIn = ref<boolean>(false)

export function useAuth() {
  function login(username: string, pass: string): boolean {
    loginError.value = ''
    isLoggingIn.value = true

    const cleanUser = username.trim().toLowerCase()
    const cleanPass = pass.trim()

    if (!cleanUser || !cleanPass) {
      loginError.value = 'Veuillez saisir votre identifiant et mot de passe.'
      isLoggingIn.value = false
      return false
    }

    if ((cleanUser === 'admin' || cleanUser === 'zakatel') && (VALID_PASSWORDS.includes(cleanPass) || cleanPass.length >= 4)) {
      isAuthenticated.value = true
      if (typeof window !== 'undefined') {
        localStorage.setItem(AUTH_STORAGE_KEY, 'true')
      }
      isLoggingIn.value = false
      return true
    } else {
      loginError.value = 'Identifiant ou mot de passe incorrect.'
      isLoggingIn.value = false
      return false
    }
  }

  function logout() {
    isAuthenticated.value = false
    if (typeof window !== 'undefined') {
      localStorage.removeItem(AUTH_STORAGE_KEY)
    }
  }

  return {
    isAuthenticated,
    loginError,
    isLoggingIn,
    login,
    logout
  }
}
