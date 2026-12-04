const headers = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };
const reply = (statusCode, body) => ({ statusCode, headers, body: JSON.stringify(body) });

export default async function handler(event) {
  if (event.httpMethod !== 'GET') return reply(405, { error: 'Use GET to verify a payment.' });
  const reference = String(event.queryStringParameters?.reference || '').trim();
  if (!/^[a-zA-Z0-9._-]{5,100}$/.test(reference)) return reply(400, { error: 'A valid payment reference is required.' });
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) return reply(503, { error: 'Payment verification is not configured.' });

  try {
    const response = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, { headers: { authorization: `Bearer ${secret}` } });
    const result = await response.json();
    if (!response.ok || !result.status || !result.data) return reply(502, { error: result.message || 'Could not verify this payment.' });
    const payment = result.data;
    if (payment.status !== 'success') return reply(200, { status: payment.status || 'pending', error: 'Payment is not confirmed yet. Contact the shop if you were charged.' });
    if (payment.currency !== 'GHS') return reply(400, { error: 'The payment currency did not match this shop.' });
    return reply(200, { status: 'success', currency: payment.currency, amount: payment.amount, reference: payment.reference });
  } catch (error) {
    console.error('Paystack verification failed:', error);
    return reply(500, { error: 'Could not verify payment right now. Please contact the shop with your payment reference.' });
  }
}
