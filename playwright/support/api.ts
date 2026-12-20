import { test as base, expect, type APIRequestContext, type APIResponse } from '@playwright/test'
import { USER } from './data'

export const PATH = {
  login: '/api/auth/login',
  product: '/api/v2/product',
  order: '/api/v2/order',
  payment: '/api/v2/confirmPayment',
}

type Options = { token?: string; data?: unknown }

export class ShoppingCartApi {
  constructor(
    private readonly request: APIRequestContext,
    private readonly token?: string,
  ) {}

  get(path: string, { token = this.token }: Options = {}) {
    return this.request.get(path, { headers: this.headers(token) })
  }

  post(path: string, { token = this.token, data }: Options = {}) {
    return this.request.post(path, {
      headers: { ...this.headers(token), 'Content-Type': 'application/json' },
      data,
    })
  }

  private headers(token?: string): Record<string, string> {
    const headers: Record<string, string> = { Accept: 'application/json' }
    if (token) headers.Authorization = `Bearer ${token}`
    return headers
  }
}

// anonymous คือผู้ใช้ที่ยังไม่ login ส่วน api คือผู้ใช้ที่ login แล้ว
export const test = base.extend<{ anonymous: ShoppingCartApi; api: ShoppingCartApi }>({
  anonymous: async ({ request }, use) => {
    await use(new ShoppingCartApi(request))
  },
  api: async ({ request, anonymous }, use) => {
    const response = await anonymous.post(PATH.login, { data: USER })
    expect(response.status(), 'login เพื่อเตรียม token ต้องสำเร็จ').toBe(200)
    await use(new ShoppingCartApi(request, (await response.json()).token))
  },
})

export async function expectJson(response: APIResponse) {
  expect(response.status()).toBe(200)
  expect(response.headers()['content-type']).toContain('application/json')
  return response.json()
}

// สเปกไม่ได้กำหนดรหัส error จึงตรวจเพียงว่าเป็นกลุ่ม 4xx
export function expectRejected(response: APIResponse) {
  expect(response.status(), 'ระบบต้องปฏิเสธด้วยรหัส 4xx').toBeGreaterThanOrEqual(400)
  expect(response.status(), 'ระบบต้องปฏิเสธด้วยรหัส 4xx').toBeLessThan(500)
}

export { expect }
