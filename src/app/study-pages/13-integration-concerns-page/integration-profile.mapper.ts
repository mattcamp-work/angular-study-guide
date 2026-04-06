import type { RawProfileApiPayload } from './integration-profile-api.types';

/** Stable strings for templates — no surprises from null or snake_case. */
export interface UiProfileCard {
  id: string;
  displayName: string;
  /** Always non-empty so assistive tech never reads a blank value. */
  email: string;
  phoneDisplay: string;
  themeDisplay: string;
}

export interface MappedProfileResult {
  card: UiProfileCard;
  /** Human-readable trace of fallbacks (good for debugging + interviews). */
  fallbacks: string[];
}

export function mapRawProfileToUi(raw: RawProfileApiPayload): MappedProfileResult {
  const fallbacks: string[] = [];

  const dn = raw.display_name?.trim();
  if (!dn) fallbacks.push('display_name missing → “Unknown user”');

  const em = raw.email_addr?.trim();
  if (!em) fallbacks.push('email_addr missing → “Not provided”');

  const ph = raw.mobile?.trim();
  if (!ph) fallbacks.push('mobile missing → “Not on file”');

  const th = raw.prefs?.theme?.trim();
  if (!th) fallbacks.push('prefs.theme missing → “System default”');

  return {
    card: {
      id: raw.user_id,
      displayName: dn || 'Unknown user',
      email: em || 'Not provided',
      phoneDisplay: ph || 'Not on file',
      themeDisplay: th || 'System default',
    },
    fallbacks,
  };
}
