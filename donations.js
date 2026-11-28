(() => {
  const form = document.getElementById('gift-form');
  const other = form.elements.custom;
  const button = form.querySelector('button[type=submit]');
  const status = document.getElementById('gift-status');
  const offline = location.protocol === 'file:';
  const format = new Intl.NumberFormat('en-CA', {style:'currency', currency:'CAD', maximumFractionDigits:2});
  function formatGift(cents) {
    return format.format(cents / 100);
  }

  let attempt;
  let busy = false;

  function selection() {
    const custom = form.elements.amount.value === 'other';
    other.disabled = !custom;
    other.closest('label').hidden = !custom;
    const raw = custom ? other.value : form.elements.amount.value;
    const cents = /^\d+(\.\d{1,2})?$/.test(raw) ? Math.round(Number(raw) * 100) : 0;
    return {cents, frequency:form.elements.frequency.value};
  }

  function refresh() {
    const {cents, frequency} = selection();
    const amount = cents > 0 ? ' ' + formatGift(cents).replace(/\.00$/, '') : '';
    button.textContent = 'Continue with' + amount + (frequency === 'monthly' ? ' monthly gift' : ' gift');
  }

  form.addEventListener('input', () => {
    attempt = undefined;
    status.textContent = '';
    refresh();
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (busy) return;
    const {cents, frequency} = selection();
    if (cents < 100 || cents > 99999999) {
      status.textContent = 'Enter a CAD amount between $1 and $999,999.99, with up to two decimal places.';
      other.focus();
      return;
    }
    if (offline) {
      const link = new URL('https://www.stepuphealth.ca/');
      link.searchParams.set('gift', String(cents));
      link.searchParams.set('frequency', frequency);
      link.hash = 'donate';
      location.assign(link.href);
      return;
    }
    busy = true;
    button.disabled = true;
    status.textContent = 'Opening Stripe Checkout…';
    try {
      attempt ||= crypto.randomUUID();
      const response = await fetch('/api/donations', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({cents, frequency, attempt})});
      const result = await response.json();
      if (!response.ok) {
        status.textContent = result.error || 'Checkout is temporarily unavailable.';
        if (result.reason) status.textContent += ' Reference: ' + result.reason + '.';
        return;
      }
      const {url} = result;
      if (new URL(url).origin !== 'https://checkout.stripe.com') throw new Error();
      location.assign(url);
    } catch {
      status.textContent = 'Checkout could not open. Please try again or email stepupcontact26@gmail.com.';
    } finally {
      busy = false;
      button.disabled = false;
    }
  });
  const params = new URLSearchParams(location.search);
  const gift = params.get('gift');
  if (/^[1-9][0-9]{2,7}$/.test(gift || '')) {
    const dollars = String(Number(gift) / 100);
    const presets = [...form.querySelectorAll('input[name="amount"]')];
    const preset = presets.find(input => input.value === dollars);
    form.elements.amount.value = preset ? dollars : 'other';
    if (!preset) other.value = dollars;
    form.elements.frequency.value = params.get('frequency') === 'monthly' ? 'monthly' : 'once';
  }
  refresh();
  if (params.get('donation') === 'cancelled') status.textContent = 'Checkout was cancelled. You can choose another amount.';
  if (!offline && params.has('session')) {
    status.textContent = 'Checking your donation…';
    fetch('/api/donations?session=' + encodeURIComponent(params.get('session')))
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(r => {status.textContent = r.paid ? 'Thank you. Stripe has confirmed your donation to StepUp.' : 'Your payment has not yet been confirmed.';})
      .catch(() => { status.textContent = 'We could not confirm your payment. Check your email or contact StepUp before trying again.'; });
  }
})();
