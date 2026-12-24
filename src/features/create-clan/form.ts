import type { ClanDraft } from '@/features/clan/createdClans';

/** Naira in one shekel, from the design. */
export const RATE = 200;
export const MAX_DESCRIPTION = 200;
export const MAX_STRIKES = 10;
/** The design leaves the limit open ("Max size TBD"). */
export const MAX_VIDEO_MB = 50;

export type Currency = 'SKL' | 'NGN';

/** The draft while it is being typed: the fee is still text, in either currency. */
export interface ClanForm extends Omit<ClanDraft, 'fee'> {
  amount: string;
  currency: Currency;
}

export const emptyForm: ClanForm = {
  access: 'free',
  isPrivate: false,
  adult: false,
  name: '',
  description: '',
  feeName: '',
  amount: '1',
  currency: 'SKL',
  caption: '',
  rules: ['', '', ''],
  strikes: 3,
};

export const nairaFee = ({ amount, currency }: ClanForm) => Math.round(Number(amount) * (currency === 'SKL' ? RATE : 1));

/** Shekels keep three decimals, so that every whole naira converts there and back. */
export function swapCurrency(form: ClanForm): Partial<ClanForm> {
  const naira = nairaFee(form);
  return form.currency === 'SKL'
    ? { currency: 'NGN', amount: naira ? String(naira) : '' }
    : { currency: 'SKL', amount: naira ? String(naira / RATE) : '' };
}

export const isAmount = (text: string, currency: Currency) =>
  (currency === 'SKL' ? /^\d{0,5}(\.\d{0,3})?$/ : /^\d{0,7}$/).test(text);

export const givenRules = (form: ClanForm) => form.rules.map((rule) => rule.trim()).filter(Boolean);

/** Whether each step, in order, has what it needs. The video is optional. */
export function completeSteps(form: ClanForm): boolean[] {
  const paid = form.access !== 'free';
  return [
    true,
    Boolean(form.name.trim() && form.description.trim()) && (!paid || (Boolean(form.feeName.trim()) && nairaFee(form) > 0)),
    true,
    givenRules(form).length > 0,
  ];
}

export function toDraft(form: ClanForm): ClanDraft {
  const { amount: _amount, currency: _currency, ...rest } = form;
  return {
    ...rest,
    name: form.name.trim(),
    description: form.description.trim(),
    feeName: form.feeName.trim(),
    caption: form.caption.trim(),
    rules: givenRules(form),
    fee: nairaFee(form),
  };
}
