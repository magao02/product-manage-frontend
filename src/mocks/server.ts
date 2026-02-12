import { server } from './node'

export function initMocks() {
  if (process.env.NODE_ENV === 'development') {
    server.listen({ onUnhandledRequest: 'bypass' })
  }
}