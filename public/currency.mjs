import {getLanguage, t} from './i18n.mjs';

const currencies = ['MYR', 'USD', 'EUR', 'GBP', 'SGD', 'IDR'];
const localeByLanguage = {en: 'en-MY', es: 'es-ES', 'zh-Hant': 'zh-Hant'};
const select = document.querySelector('#currency-select');
const status = document.querySelector('#currency-rate-status');
function readPreferredCurrency() {
  try {
    const preference = localStorage.getItem('coscolin-currency');
    return currencies.includes(preference) ? preference : 'MYR';
  } catch {
    return 'MYR';
  }
}
const preferredCurrency = readPreferredCurrency();
let currency = 'MYR';
let rates = {MYR: 1};
let rateDate = '';
let rateSource = '';
let userChangedCurrency = false;

function showRateStatus() {
  if (!status) return;
  if (!rateDate) {
    status.textContent = rateSource === 'unavailable' ? t('Exchange rates unavailable; prices shown in MYR.') : '';
  } else {
    status.textContent = t(rateSource === 'saved' ? 'Saved reference rates · {date}' : 'Reference rates · {date}', {date: rateDate});
  }
}

function applyRates(nextRates, date, source) {
  rates = nextRates;
  rateDate = date;
  rateSource = source;
  if (select) for (const option of select.options) option.disabled = !Number.isFinite(rates[option.value]);
  if (source === 'live' && !userChangedCurrency && Number.isFinite(rates[preferredCurrency])) currency = preferredCurrency;
  if (!Number.isFinite(rates[currency])) currency = 'MYR';
  if (select) select.value = currency;
  showRateStatus();
  window.dispatchEvent(new Event('currencychange'));
}

function readSavedRates() {
  try {
    const saved = JSON.parse(localStorage.getItem('coscolin-currency-rates'));
    if (!saved || typeof saved.date !== 'string' || !saved.rates || currencies.some(code => !Number.isFinite(saved.rates[code]) || saved.rates[code] <= 0)) return null;
    return saved;
  } catch {
    return null;
  }
}

const saved = readSavedRates();
if (select) {
  if (saved) {
    if (Number.isFinite(saved.rates[preferredCurrency])) currency = preferredCurrency;
    applyRates(saved.rates, saved.date, 'saved');
  } else {
    for (const option of select.options) option.disabled = option.value !== 'MYR';
  }
  select.value = currency;
  select.addEventListener('change', () => {
    if (!Number.isFinite(rates[select.value])) {
      select.value = currency;
      return;
    }
    currency = select.value;
    userChangedCurrency = true;
    try {
      localStorage.setItem('coscolin-currency', currency);
    } catch {}
    window.dispatchEvent(new Event('currencychange'));
  });
  window.addEventListener('languagechange', showRateStatus);
}

export function formatMoney(value, code = currency) {
  const rate = rates[code];
  if (!Number.isFinite(rate)) throw new Error(`Exchange rate unavailable for ${code}`);
  return new Intl.NumberFormat(localeByLanguage[getLanguage()] || 'en-MY', {
    style: 'currency',
    currency: code,
    maximumFractionDigits: code === 'IDR' ? 0 : 2
  }).format(value * rate);
}

export function formatBaseMoney(value) {
  return `RM ${value.toFixed(2)}`;
}

async function updateRates() {
  try {
    const response = await fetch('https://api.frankfurter.dev/v1/latest?base=MYR&symbols=USD,EUR,GBP,SGD,IDR', {cache: 'no-store'});
    if (!response.ok) throw new Error(`Rate service returned HTTP ${response.status}`);
    const data = await response.json();
    const nextRates = {MYR: 1};
    for (const code of currencies.slice(1)) {
      const rate = data.rates?.[code];
      if (!Number.isFinite(rate) || rate <= 0) throw new Error(`Rate service did not return ${code}`);
      nextRates[code] = rate;
    }
    if (typeof data.date !== 'string') throw new Error('Rate service did not return a rate date');
    applyRates(nextRates, data.date, 'live');
    try {
      localStorage.setItem('coscolin-currency-rates', JSON.stringify({date: data.date, rates: nextRates}));
    } catch {}
  } catch {
    if (saved) return;
    rateSource = 'unavailable';
    for (const option of select.options) option.disabled = option.value !== 'MYR';
    currency = 'MYR';
    select.value = currency;
    showRateStatus();
    window.dispatchEvent(new Event('currencychange'));
  }
}

if (select) updateRates();
