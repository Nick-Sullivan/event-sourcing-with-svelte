<script lang="ts">
  import { todoState } from "./reducer";
  import { eventStore } from "../../events/eventStore";

  let newTodoText = "";

  const addTodo = () => {
    if (!newTodoText.trim()) {
      return;
    }
    eventStore.append({
      type: "TodoAdded",
      id: crypto.randomUUID(),
      text: newTodoText.trim(),
      timestamp: Date.now(),
    });
    newTodoText = "";
  };

  const toggleTodo = (id: string) => {
    eventStore.append({
      type: "TodoToggled",
      id,
      timestamp: Date.now(),
    });
  };

  const removeTodo = (id: string) => {
    eventStore.append({
      type: "TodoRemoved",
      id,
      timestamp: Date.now(),
    });
  };
</script>

<div class="todo-list">
  <h2>Todo List</h2>

  <div class="add-todo">
    <input
      type="text"
      bind:value={newTodoText}
      onkeydown={(e) => e.key === "Enter" && addTodo()}
      placeholder="Add a new todo..."
    />
    <button onclick={addTodo}>Add</button>
  </div>

  <ul>
    {#each $todoState.todos as todo}
      <li class:completed={todo.completed}>
        <input
          type="checkbox"
          checked={todo.completed}
          onchange={() => toggleTodo(todo.id)}
        />
        <span>{todo.text}</span>
        <button onclick={() => removeTodo(todo.id)}>Remove</button>
      </li>
    {/each}
  </ul>
</div>

<style>
  .todo-list {
    margin-top: 2rem;
    padding-top: 2rem;
    border-top: 1px solid #ccc;
  }

  .add-todo {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 1rem;
  }

  input[type="text"] {
    flex: 1;
    padding: 0.5rem;
  }

  ul {
    list-style: none;
    padding: 0;
  }

  li {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem;
    margin-bottom: 0.5rem;
    background: #f5f5f5;
    border-radius: 4px;
  }

  li.completed span {
    text-decoration: line-through;
    opacity: 0.6;
  }

  li span {
    flex: 1;
  }
</style>
