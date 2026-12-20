import { test, expect, expectJson, PATH } from '../support/api'
import { DINNER_SET, SHIPPING_FEE, orderBody, paymentBody } from '../support/data'

test('E2E-01 ซื้อสินค้าตั้งแต่ login จนชำระเงินสำเร็จ', async ({ api }) => {
  const { products } = await test.step('ค้นหาสินค้าจากรายการ', async () =>
    expectJson(await api.get(PATH.product)))
  const product = products.find((p: typeof DINNER_SET) => p.product_name === DINNER_SET.product_name)
  expect(product, 'ต้องพบสินค้าในรายการ').toBeTruthy()

  await test.step('รายละเอียดสินค้าตรงกับรายการ', async () => {
    const detail = await expectJson(await api.get(`${PATH.product}/${product.id}`))
    expect(detail).toMatchObject({ ...product, id: String(product.id) })
  })

  const order = await test.step('สั่งซื้อสินค้า', async () =>
    expectJson(
      await api.post(PATH.order, {
        data: orderBody({ cart: [{ product_id: product.id, quantity: 1 }] }),
      }),
    ))
  expect(order.total_price).toBeCloseTo(product.product_price + SHIPPING_FEE, 2)

  await test.step('ชำระเงินของคำสั่งซื้อเดียวกัน', async () => {
    const payment = await expectJson(
      await api.post(PATH.payment, {
        data: paymentBody({ order_id: order.order_id, total_price: order.total_price }),
      }),
    )
    expect(payment.order_id).toBe(order.order_id)
    expect(payment.tracking_id).toMatch(/^\d+$/)
  })
})
