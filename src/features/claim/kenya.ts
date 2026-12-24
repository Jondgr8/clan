/** Networks that sell data in Kenya. */
export const PROVIDERS = ['Safaricom', 'Airtel', 'Telkom', 'Faiba'] as const;
export type Provider = (typeof PROVIDERS)[number];

export const PHONE_EXAMPLE = '0712345678';

/** "0712 345 678", "+254 712 345678" or "712345678" -> "0712345678". Null if it isn't a Kenyan mobile number. */
export function kenyanMobile(input: string): string | null {
  const digits = input.replace(/[\s()+.-]/g, '');
  const match = /^(?:254|0)?([17]\d{8})$/.exec(digits);
  return match && `0${match[1]}`;
}

/** "0712345678" -> "0712 345 678" */
export const spacedMobile = (phone: string) => phone.replace(/^(\d{4})(\d{3})(\d{3})$/, '$1 $2 $3');
