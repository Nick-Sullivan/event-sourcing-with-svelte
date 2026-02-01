<script lang="ts">
  import { eventStore } from "../../events/eventStore";
  import { counterState } from "./reducer";

  const increment = () => {
    eventStore.append({
      type: "CounterIncremented",
      amount: 1,
      timestamp: Date.now(),
    });
  };

  const decrement = () => {
    eventStore.append({
      type: "CounterDecremented",
      amount: 1,
      timestamp: Date.now(),
    });
  };

  const reset = () => {
    eventStore.append({
      type: "CounterReset",
      timestamp: Date.now(),
    });
  };
</script>

<section>
  <h2>Counter</h2>
  <p>Count: {$counterState.count}</p>
  <button onclick={increment}>Increment</button>
  <button onclick={decrement}>Decrement</button>
  <button onclick={reset}>Reset</button>
</section>

<style>
  section {
    margin-bottom: 2rem;
  }

  button {
    margin: 0.5rem;
    padding: 0.5rem 1rem;
  }
</style>
