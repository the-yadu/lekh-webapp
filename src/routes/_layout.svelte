<script>
  import Nav from "../components/Nav.svelte";
  import { themeStore } from "../stores";

  export let segment;
</script>

<Nav {segment} />

<main class={`min-h-screen ${$themeStore.bgColor} ${$themeStore.textColor}`}>
  <slot />
</main>
