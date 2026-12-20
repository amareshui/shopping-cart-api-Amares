# Shopping Cart API Test

ชุดทดสอบ API ของระบบ Shopping Cart ตาม [API Spec V.2](https://shopping.sck.co.th/docs/API-Spec-V2.html) เขียนด้วยเครื่องมือ 2 ตัว คือ Postman (รันผ่าน Newman) และ Playwright โดยทั้งสองชุดใช้รหัส test case เดียวกันเพื่อให้เทียบผลกันได้

## เริ่มใช้งาน

ต้องมี Node.js 20 ขึ้นไป และไม่ต้องติดตั้ง browser ของ Playwright เพราะทดสอบเฉพาะ API

```
npm install
npm test
```

| คำสั่ง | สิ่งที่รัน | ผลที่คาดหวัง |
|---|---|---|
| `npm run test:postman` | ชุด regression ด้วย Newman | ผ่านทั้งหมด |
| `npm run test:playwright` | ชุด regression ด้วย Playwright | ผ่านทั้งหมด |
| `npm run defects:postman` | ชุด defects ด้วย Newman | fail 10 ข้อ |
| `npm run defects:playwright` | ชุด defects ด้วย Playwright | fail 10 ข้อ |
| `npm run report` | เปิดรายงาน HTML ของ Playwright รอบล่าสุด | |

ชุด defects ตรวจพฤติกรรมที่ API ควรมีแต่ยังทำไม่ถูกต้อง จึง **ตั้งใจให้ fail** เพื่อเป็นหลักฐานของบั๊ก เมื่อ API ได้รับการแก้ไขแล้วข้อนั้นจะผ่าน และควรย้ายไปอยู่ในชุด regression

## ใช้งานใน Postman

1. กด Import แล้วเลือกไฟล์ JSON ทั้งหมดในโฟลเดอร์ `postman/`
2. เลือก environment ชื่อ **SCK Shopping Cart**
3. กด Run ที่ collection **Shopping Cart API V.2 - Regression**

แต่ละ request กดส่งเดี่ยว ๆ ได้ เพราะ collection จะ login ให้เองเมื่อยังไม่มี token

## โครงสร้าง

```
postman/
  shopping-cart-v2.postman_collection.json          ชุด regression
  shopping-cart-v2-defects.postman_collection.json  ชุด defects
  sck.postman_environment.json                      URL และบัญชีทดสอบ
playwright/
  support/api.ts                                    ตัวเรียก API, การ login และตัวตรวจที่ใช้ร่วมกัน
  support/data.ts                                   ข้อมูลทดสอบ
  tests/*.spec.ts                                   test แยกตาม endpoint
Docs-AI/
  test-cases.md                                     การวิเคราะห์และรายการ test case
  defects.md                                        บั๊กที่พบและจุดที่สเปกไม่ชัดเจน
  AI-USAGE.md                                       การใช้ AI ร่วมทำงาน
```

## ขอบเขต

ครอบคลุม 5 endpoint คือ Login, Product List, Product Detail, Submit Order และ Confirm Payment รวมถึง flow การซื้อตั้งแต่ต้นจนจบ ไม่รวมการทดสอบ UI, performance และ security เชิงลึก

ระบบปลายทางคือ `https://shopping.sck.co.th` ถ้าจะเปลี่ยนให้แก้ `baseUrl` ใน environment ของ Postman และตั้งตัวแปร `BASE_URL` สำหรับ Playwright

บัญชีและข้อมูลบัตรในโปรเจกต์นี้เป็นข้อมูลตัวอย่างที่เผยแพร่ใน API Spec V.2 ไม่ใช่ข้อมูลจริงของผู้จัดทำ
