import { createEventSourcedState } from "../../events/createEventSourcedState";
import type { TodoEvent } from "./events";

type TodoState = {
  todos: Todo[];
};

type Todo = {
  id: string;
  text: string;
  completed: boolean;
};

const todoReducer = (state: TodoState, event: TodoEvent): TodoState => {
  switch (event.type) {
    case "TodoAdded":
      return {
        todos: [
          ...state.todos,
          { id: event.id, text: event.text, completed: false },
        ],
      };
    case "TodoToggled":
      return {
        todos: state.todos.map((todo) =>
          todo.id === event.id ? { ...todo, completed: !todo.completed } : todo,
        ),
      };
    case "TodoRemoved":
      return {
        todos: state.todos.filter((todo) => todo.id !== event.id),
      };
    default:
      return state;
  }
};

export const todoState = createEventSourcedState<TodoState, TodoEvent>(
  todoReducer,
  { todos: [] },
);
