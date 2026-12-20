// ชุดนี้ตรวจพฤติกรรมที่ควรเป็น และคาดว่าจะ fail จนกว่า API จะได้รับการแก้ไข
// รายละเอียดอยู่ใน Docs-AI/defects.md
import { test, expect, expectJson, expectRejected, PATH } from '../support/api'
import { BICYCLE, DINNER_SET, SHIPPING_FEE, USER, orderBody, paymentBody } from '../support/data'

test('BUG-01 ต้องปฏิเสธการ login เมื่อรหัสผ่านผิด', async ({ anonymous }) => {
  expectRejected(await anonymous.post(PATH.login, { data: { ...USER, password: 'wrong' } }))
})

test('BUG-02 ต้องปฏิเสธรหัสสินค้าที่ไม่มีในระบบ', async ({ api }) => {
  expectRejected(await api.get(`${PATH.product}/999999`))
})

const totals = [
  { id: 'BUG-03', title: 'สินค้ารหัส 1 จำนวน 1 ชิ้น', cart: [[BICYCLE, 1]] },
  { id: 'BUG-04', title: 'สินค้ารหัส 2 จำนวน 2 ชิ้น', cart: [[DINNER_SET, 2]] },
  { id: 'BUG-05', title: 'สินค้า 2 รายการ', cart: [[DINNER_SET, 1], [BICYCLE, 1]] },
] as { id: string; title: string; cart: [typeof BICYCLE, number][] }[]
for (const { id, title, cart } of totals) {
  test(`${id} ต้องคำนวณยอดรวมถูกต้องเมื่อสั่ง${title}`, async ({ api }) => {
    const data = orderBody({ cart: cart.map(([p, quantity]) => ({ product_id: p.id, quantity })) })
    const body = await expectJson(await api.post(PATH.order, { data }))
    const expected = cart.reduce((sum, [p, quantity]) => sum + p.product_price * quantity, SHIPPING_FEE)
    expect(body.total_price).toBeCloseTo(expected, 2)
  })
}

const rejected = [
  { id: 'BUG-06', title: 'การสั่งซื้อจำนวน 0 ชิ้น', path: PATH.order, data: orderBody({ cart: [{ product_id: 2, quantity: 0 }] }) },
  { id: 'BUG-07', title: 'การสั่งซื้อที่ไม่มีที่อยู่จัดส่ง', path: PATH.order, data: orderBody({ shipping_address: undefined }) },
  { id: 'BUG-08', title: 'การชำระเงินด้วยเลขบัตรที่ผิดรูปแบบ', path: PATH.payment, data: paymentBody({ card_number: '123' }) },
  { id: 'BUG-09', title: 'การชำระเงินที่ไม่มี CVV', path: PATH.payment, data: paymentBody({ cvv: undefined }) },
]
for (const { id, title, path, data } of rejected) {
  test(`${id} ต้องปฏิเสธ${title}`, async ({ api }) => {
    expectRejected(await api.post(path, { data }))
  })
}

test('BUG-10 ต้องปฏิเสธการชำระเงินเมื่อยอดไม่ตรงกับคำสั่งซื้อ', async ({ api }) => {
  const order = await expectJson(await api.post(PATH.order, { data: orderBody() }))
  const data = paymentBody({ order_id: order.order_id, total_price: 1 })
  expectRejected(await api.post(PATH.payment, { data }))
})
