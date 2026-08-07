import type { MilanesaId } from '../data/milanesas';

/**
 * Nombres de eventos en un solo lugar y en snake_case, como en el client portal.
 * Tenerlos centralizados evita el clásico "milanesa_voted" vs "milanesaVoted"
 * vs "vote_milanesa" conviviendo en el mismo proyecto de PostHog.
 */
export const AnalyticsEvent = {
  pollViewed: 'milanesa_poll_viewed',
  voted: 'milanesa_voted'
} as const;

export type AnalyticsEventName =
  (typeof AnalyticsEvent)[keyof typeof AnalyticsEvent];

/** Propiedades que describen la opción elegida. */
export type MilanesaVoteProperties = {
  milanesa: MilanesaId;
  milanesa_label: string;
  is_veggie: boolean;
  /** Milisegundos entre que se vio la encuesta y que se votó. */
  time_to_vote_ms: number;
};
