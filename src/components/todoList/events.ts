export type TodoEvent =
  | { type: "TodoAdded"; id: string; text: string; timestamp: number }
  | { type: "TodoToggled"; id: string; timestamp: number }
  | { type: "TodoRemoved"; id: string; timestamp: number };
