export type CounterEvent =
  | { type: "CounterIncremented"; amount: number; timestamp: number }
  | { type: "CounterDecremented"; amount: number; timestamp: number }
  | { type: "CounterReset"; timestamp: number };
