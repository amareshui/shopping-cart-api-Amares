import { test, expect, expectJson, expectRejected, PATH } from '../support/api'
import { orderBody } from '../support/data'

test('ORDER-01 สั่งซื้อสินค้า 1 ชิ้นแล้วได้เลขคำสั่งซื้อและยอดรวมค่าจัดส่ง', async ({ api }) => {
  const body = await expectJson(await api.post(PATH.order, { data: orderBody() }))
  expect(body).toEqual({ order_id: expect.any(Number), total_price: 14.95 })
  expect(Number.isInteger(body.order_id)).toBe(true)
  expect(body.order_id).toBeGreaterThan(0)
})

test('ORDER-02 ปฏิเสธการสั่งซื้อเมื่อไม่ส่ง token', async ({ anonymous }) => {
  expectRejected(await anonymous.post(PATH.order, { data: orderBody() }))
})

const rejected = [
  { id: 'ORDER-03', title: 'ตะกร้าว่าง', data: orderBody({ cart: [] }) },
  { id: 'ORDER-04', title: 'ไม่ส่งตะกร้า', data: orderBody({ cart: undefined }) },
  { id: 'ORDER-05', title: 'ส่ง JSON ผิดรูปแบบ', data: Buffer.from('{"cart":') },
]
for (const { id, title, data } of rejected) {
  test(`${id} ปฏิเสธการสั่งซื้อเมื่อ${title}`, async ({ api }) => {
    expectRejected(await api.post(PATH.order, { data }))
  })
}
