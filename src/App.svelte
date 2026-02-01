<script lang="ts">
  import Counter from "./components/counter/Counter.svelte";
  import TodoList from "./components/todoList/TodoList.svelte";
</script>

<main>
  <h1>Event-Sourced Svelte App</h1>
  <Counter />
  <TodoList />
</main>

<style>
  main {
    max-width: 800px;
    margin: 0 auto;
    padding: 2rem;
    font-family:
      system-ui,
      -apple-system,
      sans-serif;
  }

  h1 {
    color: #ff3e00;
  }
</style>
