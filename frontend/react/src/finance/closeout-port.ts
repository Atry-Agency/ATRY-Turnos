import type {AppPort} from '../app/port';
/** UI dependencies only; permits the same closeout to run against an isolated public demonstration. */
export type CloseoutPort=Pick<AppPort,'business'|'user'|'session'|'agendaPreferences'|'navigate'|'icon'|'scope'|'request'|'serviceIcon'|'notify'>;
