import type { CounterEvent } from "../components/counter/events";
import type { TodoEvent } from "../components/todoList/events";

export type Event = CounterEvent | TodoEvent;

export type EventEnvelope = {
  id: string;
  event: Event;
};
