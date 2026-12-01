import { create } from 'zustand'

// the reference builder use-toast: one toast at a time (TOAST_LIMIT = 1), 5 s auto-dismiss. A new toast replaces the current one.
const TOAST_LIMIT = 1
const DEFAULT_DURATION = 5000
let timer = null

export const useToastStore = create((set) => ({
  toasts: [],
  addToast: (toast) => set(() => {
    const id = crypto.randomUUID()
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }))
    }, toast.duration || DEFAULT_DURATION)
    return { toasts: [{ id, ...toast }].slice(0, TOAST_LIMIT) }
  }),
  removeToast: (id) => set((state) => ({
    toasts: state.toasts.filter((t) => t.id !== id)
  }))
}))

/** API unchanged: toast.success(message, { description?, duration? }). */
export const toast = {
  success: (message, options = {}) => useToastStore.getState().addToast({ type: 'success', message, ...options }),
  error: (message, options = {}) => useToastStore.getState().addToast({ type: 'error', message, ...options }),
  info: (message, options = {}) => useToastStore.getState().addToast({ type: 'info', message, ...options }),
  warning: (message, options = {}) => useToastStore.getState().addToast({ type: 'warning', message, ...options }),
}
