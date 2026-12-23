import { env, fail } from '../../config/env.js';
const base = 'https://sandbox.sslcommerz.com';
const auth = () => ({ store_id: env.SSL_STORE_ID, store_passwd: env.SSL_STORE_PASS });
export async function init(o) {
  const back = (x) => `${env.SERVER_URL}/api/payment/${x}`;
  const body = new URLSearchParams({ ...auth(), total_amount: o.totalAmount, currency: 'BDT', tran_id: o.tranId,
    success_url: back('success'), fail_url: back('fail'), cancel_url: back('cancel'),
    cus_name: o.buyerName, cus_email: o.buyerEmail, cus_phone: o.buyerPhone, cus_add1: o.deliveryAddress,
    cus_city: o.deliveryDistrict, cus_country: 'Bangladesh', shipping_method: 'NO',
    product_name: o.batchTitle, product_category: 'Produce', product_profile: 'general' });
  const data = await (await fetch(`${base}/gwprocess/v4/api.php`, { method: 'POST', body })).json();
  return data.GatewayPageURL || fail(502, 'Payment could not start');
}
export async function validate(valId) {
  const q = new URLSearchParams({ ...auth(), val_id: valId, format: 'json' });
  return (await fetch(`${base}/validator/api/validationserverAPI.php?${q}`)).json();
}
