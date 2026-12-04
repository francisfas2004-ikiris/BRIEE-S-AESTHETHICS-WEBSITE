import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const productsFile = fileURLToPath(new URL('../../data/products.json', import.meta.url));
const jsonHeaders = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };
const reply = (statusCode, body) => ({ statusCode, headers: jsonHeaders, body: JSON.stringify(body) });

function parsePrice(value) {
  const amount = Number(String(value ?? '').replace(/[^\d.]/g, ''));
  return Number.isFinite(amount) && amount > 0 ? Math.round(amount * 100) : null;
}

export default async function handler(event) {
  if (event.httpMethod !== 'POST') return reply(405, { error: 'Use POST to start a payment.' });
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) return reply(503, { error: 'Secure checkout is not configured yet. Please contact the shop.' });

  let body;
  try { body = JSON.parse(event.body || '{}'); } catch { return reply(400, { error: 'Invalid request.' }); }
  const email = String(body.email || '').trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply(400, { error: 'Enter a valid email address.' });
  if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > 30) return reply(400, { error: 'Your bag is empty or contains too many items.' });

  try {
    const catalog = JSON.parse(await readFile(productsFile, 'utf8')).products || [];
    let amount = 0;
    const items = [];
    for (const requested of body.items) {
      const name = String(requested.name || '').trim();
      const quantity = Number(requested.quantity);
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) return reply(400, { error: 'Invalid item quantity.' });
      const product = catalog.find(item => item.name === name);
      const unitAmount = product && parsePrice(product.price);
      if (!unitAmount) return reply(400, { error: `A valid price is not set for ${name || 'one item'}. Please message the shop.` });
      amount += unitAmount * quantity;
      items.push({ name, quantity, unit_amount_pesewas: unitAmount });
    }
    const origin = event.headers.origin || (event.headers.host ? `https://${event.headers.host}` : '');
    const response = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: { authorization: `Bearer ${secret}`, 'content-type': 'application/json' },
      body: JSON.stringify({ email, amount, currency: 'GHS', callback_url: `${origin}/?payment=return`, metadata: { custom_fields: [{ display_name: 'Store', variable_name: 'store', value: "BRIEE'S AESTHETICS" }], cart: items } })
    });
    const result = await response.json();
    if (!response.ok || !result.status || !result.data?.authorization_url) return reply(502, { error: result.message || 'The payment provider could not start checkout.' });
    return reply(200, { authorization_url: result.data.authorization_url, reference: result.data.reference });
  } catch (error) {
    console.error('Paystack initialization failed:', error);
    return reply(500, { error: 'Could not start checkout. Please try again or contact the shop.' });
  }
}
