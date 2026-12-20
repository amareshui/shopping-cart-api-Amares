import { test, expect, expectJson, expectRejected, PATH } from '../support/api'
import { BICYCLE, DINNER_SET } from '../support/data'

test('LIST-01 รายการสินค้ามีข้อมูลครบและตรงตามสเปก', async ({ api }) => {
  const body = await expectJson(await api.get(PATH.product))
  expect(body).toEqual({ total: 2, products: [BICYCLE, DINNER_SET] })
})

test('LIST-02 ปฏิเสธการดูรายการสินค้าเมื่อไม่ส่ง token', async ({ anonymous }) => {
  expectRejected(await anonymous.get(PATH.product))
})

test('LIST-03 ปฏิเสธการดูรายการสินค้าเมื่อ token ไม่ถูกต้อง', async ({ anonymous }) => {
  expectRejected(await anonymous.get(PATH.product, { token: 'invalid-token' }))
})

const details = [
  { id: 'DETAIL-01', product: DINNER_SET, quantity: '10', product_brand: 'CoolKidz' },
  { id: 'DETAIL-02', product: BICYCLE, quantity: '5', product_brand: 'SportsFun' },
]
for (const { id, product, ...extra } of details) {
  test(`${id} รายละเอียดสินค้ารหัส ${product.id} ถูกต้อง`, async ({ api }) => {
    const body = await expectJson(await api.get(`${PATH.product}/${product.id}`))
    // ตัวอย่างในสเปกส่ง id และ quantity เป็น string
    expect(body).toEqual({ ...product, ...extra, id: String(product.id) })
  })
}

test('DETAIL-03 ปฏิเสธรหัสสินค้าที่ไม่ใช่ตัวเลข', async ({ api }) => {
  expectRejected(await api.get(`${PATH.product}/abc`))
})

test('DETAIL-04 ปฏิเสธการดูรายละเอียดสินค้าเมื่อไม่ส่ง token', async ({ anonymous }) => {
  expectRejected(await anonymous.get(`${PATH.product}/${DINNER_SET.id}`))
})
