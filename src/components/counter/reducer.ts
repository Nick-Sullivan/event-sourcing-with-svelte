import { createEventSourcedState } from "../../events/createEventSourcedState";
import type { CounterEvent } from "./events";

type CounterState = {
  count: number;
};

const counterReducer = (
  state: CounterState,
  event: CounterEvent,
): CounterState => {
  switch (event.type) {
    case "CounterIncremented":
      return { count: state.count + event.amount };
    case "CounterDecremented":
      return { count: state.count - event.amount };
    case "CounterReset":
      return { count: 0 };
    default:
      return state;
  }
};

export const counterState = createEventSourcedState<CounterState, CounterEvent>(
  counterReducer,
  { count: 0 },
);
