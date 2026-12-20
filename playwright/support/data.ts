// ข้อมูลทดสอบทั้งหมดมาจากตัวอย่างใน API Spec V.2
export const USER = { user: 'john', password: 'password' }

export const SHIPPING_FEE = 2 // คำนวณย้อนจากสเปก: ยอดรวม 14.95 - ราคาสินค้า 12.95

export const BICYCLE = {
  id: 1,
  product_name: 'Balance Training Bicycle',
  product_price: 119.95,
  product_image: '/Balance_Training_Bicycle.png',
}

export const DINNER_SET = {
  id: 2,
  product_name: '43 Piece dinner Set',
  product_price: 12.95,
  product_image: '/43_Piece_dinner_Set.png',
}

export const orderBody = (overrides: Record<string, unknown> = {}) => ({
  cart: [{ product_id: DINNER_SET.id, quantity: 1 }],
  shipping_method: 'Kerry',
  shipping_address: '405/37 ถ.มหิดล',
  shipping_sub_district: 'ท่าศาลา',
  shipping_district: 'เมือง',
  shipping_province: 'เชียงใหม่',
  shipping_zip_code: '50000',
  recipient_name: 'ณัฐญา ชุติบุตร',
  recipient_phone_number: '0970809292',
  ...overrides,
})

export const paymentBody = (overrides: Record<string, unknown> = {}) => ({
  order_id: 8004359122,
  payment_type: 'credit',
  type: 'visa',
  card_number: '4719700591590995',
  cvv: '752',
  expired_month: 7,
  expired_year: 20,
  card_name: 'Karnwat Wongudom',
  total_price: 14.95,
  ...overrides,
})
