import { test, expect, expectJson, expectRejected, PATH } from '../support/api'
import { paymentBody } from '../support/data'

test('PAY-01 ชำระเงินสำเร็จแล้วได้วันเวลาชำระเงินและเลขติดตามพัสดุ', async ({ api }) => {
  const body = await expectJson(await api.post(PATH.payment, { data: paymentBody() }))
  expect(body).toEqual({
    payment_date: expect.stringMatching(/^\d{1,2}\/\d{1,2}\/\d{4} \d{2}:\d{2}:\d{2}$/),
    shipping: 'Kerry',
    tracking_id: expect.stringMatching(/^\d+$/),
    order_id: paymentBody().order_id,
  })
})

test('PAY-02 ปฏิเสธการชำระเงินเมื่อไม่ส่ง token', async ({ anonymous }) => {
  expectRejected(await anonymous.post(PATH.payment, { data: paymentBody() }))
})

const rejected = [
  { id: 'PAY-03', title: 'ไม่ส่งเลขคำสั่งซื้อ', data: paymentBody({ order_id: undefined }) },
  { id: 'PAY-04', title: 'ไม่ส่งยอดรวม', data: paymentBody({ total_price: undefined }) },
  { id: 'PAY-05', title: 'ส่ง JSON ผิดรูปแบบ', data: Buffer.from('{"order_id":') },
]
for (const { id, title, data } of rejected) {
  test(`${id} ปฏิเสธการชำระเงินเมื่อ${title}`, async ({ api }) => {
    expectRejected(await api.post(PATH.payment, { data }))
  })
}
