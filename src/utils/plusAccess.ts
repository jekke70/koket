import {Recipe} from '../types';

export const PLUS_STORAGE_KEY = 'cc_koket_plus_unlocked_v1';

/**
 * The 8 built-in recipes that remain completely free for every visitor.
 * All other 20 built-in recipes require Campingköket Plus (49 kr one-time).
 */
export const FREE_RECIPE_IDS = new Set<string>([
  'recept-1-hamburgarstuvning',
  'recept-6-bakad-burgare-i-folie',
  'recept-9-pasta-bolognese-de-camper',
  'recept-14-aggnaste',
  'recept-15-lattlagat-i-folie',
  'recept-20-friluftspopcorn-over-glod',
  'recept-24-agg-och-korvrora',
  'recept-28-pinnbrod-over-glod',
]);

export function isRecipeFree(recipe: Recipe): boolean {
  if (recipe.isCustom) return true;
  return FREE_RECIPE_IDS.has(recipe.id);
}

function readEnvString(key: 'VITE_STRIPE_KOKET_URL' | 'VITE_VIP_CODE'): string {
  try {
    const env = import.meta?.env as Record<string, unknown> | undefined;
    const val = env?.[key];
    return typeof val === 'string' ? val.trim() : '';
  } catch {
    return '';
  }
}

/**
 * Validates and returns the configured Stripe Payment Link URL.
 * Defaults to "https://stripe.com" if not configured.
 */
export function getSafeStripeCheckoutUrl(): string {
  const raw =
    (import.meta.env?.VITE_STRIPE_KOKET_URL as string | undefined)?.trim() ||
    readEnvString('VITE_STRIPE_KOKET_URL') ||
    'https://stripe.com';
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return 'https://stripe.com';
  } catch {
    return 'https://stripe.com';
  }
}

export type VipErrorCode = 'not_configured' | 'empty' | 'invalid';

/**
 * Validates a user-entered VIP unlock code against VITE_VIP_CODE.
 * Never embeds any fallback or literal code in source.
 */
export function verifyVipCode(input: string): {ok: boolean; errorCode?: VipErrorCode} {
  const configured = readEnvString('VITE_VIP_CODE');
  if (!configured) {
    return {
      ok: false,
      errorCode: 'not_configured',
    };
  }

  const normalizedInput = input.trim().toUpperCase();
  if (!normalizedInput) {
    return {
      ok: false,
      errorCode: 'empty',
    };
  }

  // Constant-length comparison against normalized code
  const normalizedTarget = configured.toUpperCase();
  let mismatch = normalizedInput.length ^ normalizedTarget.length;
  const maxLen = Math.max(normalizedInput.length, normalizedTarget.length);
  for (let i = 0; i < maxLen; i += 1) {
    const a = i < normalizedInput.length ? normalizedInput.charCodeAt(i) : 0;
    const b = i < normalizedTarget.length ? normalizedTarget.charCodeAt(i) : 0;
    mismatch |= a ^ b;
  }

  if (mismatch === 0) {
    return {ok: true};
  }

  return {
    ok: false,
    errorCode: 'invalid',
  };
}
