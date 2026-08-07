import { useSyncExternalStore } from 'react';
import { subscribeToEvents, type LoggedEvent } from '../analytics/eventLog';

let snapshot: readonly LoggedEvent[] = [];

const subscribe = (onStoreChange: () => void): (() => void) =>
  subscribeToEvents((events) => {
    snapshot = events;
    onStoreChange();
  });

const getSnapshot = (): readonly LoggedEvent[] => snapshot;

/** Últimos eventos enviados, para el panel de la demo. */
export const useEventLog = (): readonly LoggedEvent[] =>
  useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
