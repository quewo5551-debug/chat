import Cookies from 'js-cookie'
import { scopedSessionStorage } from './scopedStorage'

const authorization = "authorization"

export const setCookie = (token) => {
  if (!token) return
  scopedSessionStorage.setItem(authorization, token)
}

export const getCookie = () => {
  const sessionToken = scopedSessionStorage.getItem(authorization)
  if (sessionToken) return sessionToken
  const cookieToken = Cookies.get(authorization)
  if (cookieToken) {
    scopedSessionStorage.setItem(authorization, cookieToken)
  }
  return cookieToken
}

export const removeCookie = () => {
  scopedSessionStorage.removeItem(authorization)
  Cookies.remove(authorization)
}
