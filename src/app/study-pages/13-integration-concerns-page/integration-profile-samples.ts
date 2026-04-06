import type { RawProfileApiPayload } from './integration-profile-api.types';

export const MESSY_PROFILE_PAYLOAD: RawProfileApiPayload = {
  user_id: 'usr_8f3k',
  display_name: null,
  mobile: null,
  prefs: null,
};

export const CLEAN_PROFILE_PAYLOAD: RawProfileApiPayload = {
  user_id: 'usr_8f3k',
  display_name: 'Riley Chen',
  email_addr: 'riley.chen@example.com',
  mobile: '+1 555-0102',
  prefs: { theme: 'dark' },
};
