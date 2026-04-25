import userApi from '@/api/modules/user'
import { scopedSessionStorage } from '@/utils/scopedStorage'

const state = {
  isLogin: scopedSessionStorage.getJson('isLogin', { legacyKey: 'isLogin', migrate: true, defaultValue: false }),
  userInfo: (() => {
    const fromSession = scopedSessionStorage.getJson('userInfo', { defaultValue: null })
    if (fromSession) return fromSession
    try {
      const legacy = JSON.parse(window.localStorage.getItem('userInfo') || 'null')
      if (legacy) {
        scopedSessionStorage.setJson('userInfo', legacy)
        return legacy
      }
    } catch (e) {}
    return {}
  })()
}

const mutations = {
  login(state, data) {
    state.isLogin = true,
    state.userInfo = data
    let dataString = JSON.stringify(data)
    scopedSessionStorage.setItem('userInfo', dataString)
    scopedSessionStorage.setItem('isLogin', true)
  },
  logout(state) {
    state.isLogin = false,
    state.userInfo = ''
    scopedSessionStorage.removeItem('userInfo', { legacyKey: 'userInfo' })
    scopedSessionStorage.setItem('isLogin', false)
    try {
      window.localStorage.removeItem('userInfo')
    } catch (e) {}
  }
}

const actions = {
  LOGIN({commit}, data) {
    commit('login', data)
  },
  LOGOUT({commit}, data) {
    commit('logout', data)
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}
