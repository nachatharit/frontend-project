import { ref, onMounted, onUnmounted, nextTick } from 'vue'

export const useIframe = window.self !== window.top
type MessageHandler = (data: any, event: MessageEvent) => void
export const allowedOrigin = import.meta.env.VITE_BASE_RESPONDER_URL ?? ''

const dynamicHandlers: Record<string, MessageHandler[]> = {}

export function receiveFromParent() {
  const configReady = ref<boolean>(false)
  const receiveData = ref<Record<string, any>>({})
  const shareToken = ref<string>('')
  const color = ref<string>('')

  const staticHandlers: Record<string, MessageHandler> = {
    'init-config': (data, event) => {
      configReady.value = true
      shareToken.value = event.data.shareToken
      color.value = event.data.color
    },
    'change-color': (data, event) => {
      color.value = event.data.color
    },
  }

  function handleMessage(event: MessageEvent) {
    if (event.origin !== allowedOrigin) {
      return
    }

    const { type, data } = event.data || {}
    if (typeof type !== 'string') return

    console.log('Received message:', event.data)
    receiveData.value = data
    if (staticHandlers[type]) {
      staticHandlers[type](data, event)
    }

    if (dynamicHandlers[type]) {
      for (const fn of dynamicHandlers[type]) {
        fn(data, event)
      }
    }
  }

  function onMessage(type: string, handler: MessageHandler) {
    if (!dynamicHandlers[type]) {
      dynamicHandlers[type] = []
    }
    dynamicHandlers[type].push(handler)
  }

  onMounted(() => {
    if (!useIframe) {
      receiveData.value = {}
      configReady.value = true
    }
    window.addEventListener('message', handleMessage)
  })

  onUnmounted(() => {
    window.removeEventListener('message', handleMessage)
  })

  return {
    configReady,
    receiveData,
    useIframe,
    color,
    shareToken,
    onMessage,
  }
}

export function sendToParent(type: string, data: any) {
  let clonableData = data

  if (typeof data === 'object' && data !== null) {
    clonableData = JSON.parse(JSON.stringify(data))
  } else if (Array.isArray(data)) {
    clonableData = data.filter((item) => typeof item !== 'function')
  }

  nextTick(() => {
    try {
      window.parent?.postMessage({ type, data: clonableData }, allowedOrigin)
      console.log('Message sent successfully')
    } catch (error) {
      console.error('Error sending message to parent:', error)
    }
  })
}
