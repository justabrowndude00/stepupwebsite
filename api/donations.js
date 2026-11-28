// Vercel Node function. Stripe holds payment details and the donation ledger.
const endpoint = 'https://api.stripe.com/v1/checkout/sessions';
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

module.exports = async function donations(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!['GET', 'POST'].includes(req.method)) {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).end();
  }
  const secret = process.env.STRIPE_SECRET_KEY?.trim();
  if (!secret) return res.status(503).json({error: 'Online donations are temporarily unavailable.'});
  const headers = {Authorization: 'Bearer ' + secret};
  try {
    if (req.method === 'GET') {
      const session = req.query.session;
      if (typeof session !== 'string' || !/^cs_(test|live)_[a-zA-Z0-9]{12,200}$/.test(session)) {
        return res.status(400).json({error: 'Invalid confirmation link.'});
      }
      const reply = await fetch(endpoint + '/' + session, {headers, signal: AbortSignal.timeout(12000)});
      if (!reply.ok) return res.status(reply.status === 404 ? 404 : 502).json({error: 'Unable to confirm this donation.'});
      const data = await reply.json();
      if (data.metadata?.program !== 'stepup-mobility') return res.status(404).end();
      return res.json({paid: data.status === 'complete' && data.payment_status === 'paid'});
    }
    const configured = new URL(process.env.SITE_URL || 'https://www.stepuphealth.ca').origin;
    const origins = new Set([configured]);
    if (['https://www.stepuphealth.ca', 'https://stepuphealth.ca'].includes(configured)) {
      origins.add('https://www.stepuphealth.ca');
      origins.add('https://stepuphealth.ca');
    }
    const origin = req.headers.origin;
    if (!origins.has(origin)) return res.status(403).json({error: 'Open the donation form on the StepUp website.'});
    if (!/^application\/json(?:;|$)/i.test(req.headers['content-type'] || '')) return res.status(415).end();
    const {cents, frequency, attempt} = req.body || {};
    if (!Number.isSafeInteger(cents) || cents < 100 || cents > 99999999 ||
        !['once','monthly'].includes(frequency) || typeof attempt !== 'string' || !uuid.test(attempt)) {
      return res.status(400).json({error: 'Choose a valid CAD amount and frequency.'});
    }
    const monthly = frequency === 'monthly';
    const form = new URLSearchParams({
      mode: monthly ? 'subscription' : 'payment',
      'line_items[0][quantity]': '1',
      'line_items[0][price_data][currency]': 'cad',
      'line_items[0][price_data][unit_amount]': String(cents),
      'metadata[program]': 'stepup-mobility',
      success_url: origin + '/?session={CHECKOUT_SESSION_ID}#donate',
      cancel_url: origin + '/?donation=cancelled#donate'
    });
    if (process.env.STRIPE_PRODUCT_ID) {
      form.set('line_items[0][price_data][product]', process.env.STRIPE_PRODUCT_ID);
    } else {
      form.set('line_items[0][price_data][product_data][name]', 'StepUp mobility aid donation');
    }
    if (monthly) form.set('line_items[0][price_data][recurring][interval]', 'month');
    else form.set('submit_type', 'donate');
    headers['Idempotency-Key'] = 'stepup-' + attempt;
    const reply = await fetch(endpoint, {method:'POST', headers, body:form, signal:AbortSignal.timeout(12000)});
    if (!reply.ok) {
      const detail = await reply.json().catch(() => ({}));
      const code = detail.error?.code;
      const param = detail.error?.param;
      console.error('Stripe Checkout request failed', {
        status: reply.status, code, param, requestId: reply.headers.get('request-id'),
        // Only log validation messages. Authentication errors can echo a key fragment.
        message: reply.status === 400 && detail.error?.type === 'invalid_request_error'
          ? detail.error.message?.slice(0, 900) : undefined
      });
      const reason = reply.status === 401 ? 'stripe-auth'
        : reply.status === 403 ? 'stripe-permission'
        : code === 'resource_missing' ? 'stripe-resource'
        : 'stripe-request';
      return res.status(502).json({error:'Checkout is temporarily unavailable. Please email stepupcontact26@gmail.com.', reason});
    }
    const session = await reply.json();
    if (!session.url) throw new Error('Missing checkout destination');
    return res.json({url:session.url});
  } catch {
    return res.status(503).json({error:'Stripe is temporarily unavailable. Please try again.'});
  }
};
