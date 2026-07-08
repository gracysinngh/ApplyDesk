import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react"
import {
  clearStoredAuth,
  getStoredAuth,
  setStoredAuth,
} from "../lib/api.js"

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => getStoredAuth())

  const token = auth.token
  const user = auth.user
  const isAuthenticated = Boolean(token)

  useEffect(() => {
    if (token && user) {
      setStoredAuth({ token, user })
      return
    }

    clearStoredAuth()
  }, [token, user])

  function signIn(authPayload) {
    setAuth({
      token: authPayload.token,
      user: authPayload.user,
    })
  }

  function signOut() {
    setAuth({
      token: "",
      user: null,
    })

    clearStoredAuth()
  }

  function updateUser(nextUser) {
    setAuth((currentAuth) => ({
      ...currentAuth,
      user: nextUser,
    }))
  }

  const value = {
    token,
    user,
    isAuthenticated,
    signIn,
    signOut,
    updateUser,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider")
  }

  return context
}