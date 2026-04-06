/**
 * Shape the backend actually returns — snake_case, optionals, nulls.
 * Your UI layer should never assume this matches Angular conventions.
 */
export interface RawProfileApiPayload {
  user_id: string;
  display_name: string | null;
  email_addr?: string;
  mobile?: string | null;
  prefs?: {
    theme?: string | null;
  } | null;
}
