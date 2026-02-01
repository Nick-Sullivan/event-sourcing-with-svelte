import { readable } from "svelte/store";
import { eventStore } from "./eventStore";
import type { EventEnvelope } from "./events";

export const createEventSourcedState = <TState, TEvent>(
  reducer: (state: TState, event: TEvent) => TState,
  initialState: TState,
) => {
  return readable<TState>(initialState, (set) => {
    let currentState = initialState;
    const updateState = (newEvents: EventEnvelope[]) => {
      for (const envelope of newEvents) {
        currentState = reducer(currentState, envelope.event as TEvent);
      }
      set(currentState);
    };
    eventStore.subscribe(updateState);
    return () => eventStore.unsubscribe(updateState);
  });
};
