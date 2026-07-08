const API_BASE =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:3001/api"

const AUTH_TOKEN_KEY = "applydesk.token"
const AUTH_USER_KEY = "applydesk.user"

const OLD_TOKEN_KEY = "applyflow.token"
const OLD_USER_KEY = "applyflow.user"

function migrateStoredAuth() {
  const currentToken = localStorage.getItem(AUTH_TOKEN_KEY)

  if (currentToken) {
    return
  }

  const oldToken = localStorage.getItem(OLD_TOKEN_KEY)
  const oldUser = localStorage.getItem(OLD_USER_KEY)

  if (oldToken) {
    localStorage.setItem(AUTH_TOKEN_KEY, oldToken)
  }

  if (oldUser) {
    localStorage.setItem(AUTH_USER_KEY, oldUser)
  }

  localStorage.removeItem(OLD_TOKEN_KEY)
  localStorage.removeItem(OLD_USER_KEY)
}

migrateStoredAuth()

export function getStoredAuth() {
  const token = localStorage.getItem(AUTH_TOKEN_KEY) || ""
  const storedUser = localStorage.getItem(AUTH_USER_KEY)

  let user = null

  if (storedUser) {
    try {
      user = JSON.parse(storedUser)
    } catch {
      localStorage.removeItem(AUTH_USER_KEY)
    }
  }

  return {
    token,
    user,
  }
}

export function setStoredAuth({ token, user }) {
  localStorage.setItem(AUTH_TOKEN_KEY, token)
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user))
}

export function clearStoredAuth() {
  localStorage.removeItem(AUTH_TOKEN_KEY)
  localStorage.removeItem(AUTH_USER_KEY)

  localStorage.removeItem(OLD_TOKEN_KEY)
  localStorage.removeItem(OLD_USER_KEY)
}

export async function apiRequest(path, options = {}) {
  const {
    method = "GET",
    body,
    auth = true,
  } = options

  const headers = {
    "Content-Type": "application/json",
  }

  if (auth) {
    const token = localStorage.getItem(AUTH_TOKEN_KEY)

    if (token) {
      headers.Authorization = `Bearer ${token}`
    }
  }

  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong. Please try again.")
  }

  return data
}

export function formatDate(value, options = {}) {
  if (!value) {
    return "—"
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return "—"
  }

  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...options,
  })
}

export function toInputDate(value) {
  if (!value) {
    return ""
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return ""
  }

  return date.toISOString().slice(0, 10)
}