/** Payload the child emits when its actions fire—parent can react without knowing child internals. */
export interface ChildToolbarEventPayload {
  action: 'save' | 'select';
  context: string;
  timestamp: string;
}
