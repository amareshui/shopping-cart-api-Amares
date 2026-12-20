import { test, expect, expectJson, expectRejected, PATH } from '../support/api'
import { USER } from '../support/data'

test('LOGIN-01 login ด้วยข้อมูลที่ถูกต้องแล้วได้ token', async ({ anonymous }) => {
  const body = await expectJson(await anonymous.post(PATH.login, { data: USER }))
  expect(body).toEqual({ token: expect.stringMatching(/\S+/) })
})

const rejected = [
  { id: 'LOGIN-02', title: 'ชื่อผู้ใช้ที่ไม่มีในระบบ', data: { ...USER, user: 'unknown' } },
  { id: 'LOGIN-03', title: 'ไม่ส่งรหัสผ่าน', data: { user: USER.user } },
  { id: 'LOGIN-04', title: 'ส่ง JSON ผิดรูปแบบ', data: Buffer.from('{"user":') },
]
for (const { id, title, data } of rejected) {
  test(`${id} ปฏิเสธการ login เมื่อ${title}`, async ({ anonymous }) => {
    expectRejected(await anonymous.post(PATH.login, { data }))
  })
}
