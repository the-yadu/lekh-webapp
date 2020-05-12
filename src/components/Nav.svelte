<script>
  import { fly } from "svelte/transition";
  let menuOpen = false;
</script>

<style>
  .menu-icon {
    height: 30px;
    width: 30px;
    position: fixed;
    z-index: 2;
    left: 50px;
    top: 30px;
    cursor: pointer;
  }
  .menu-icon__line {
    height: 2px;
    width: 30px;
    display: block;
    margin-bottom: 4px;
  }
  .menu-icon__line-left {
    width: 15px;
  }
  .menu-icon__line-right {
    width: 15px;
    float: right;
  }
</style>

{#if !menuOpen}
  <div
    class="menu-icon"
    transition:fly
    class:hidden={menuOpen}
    on:click={() => (menuOpen = !menuOpen)}>
    <span class="bg-gray-900 menu-icon__line menu-icon__line-left" />
    <span class="bg-gray-900 menu-icon__line" />
    <span class="bg-gray-900 menu-icon__line menu-icon__line-right" />
  </div>
{:else}
  <div
    class="fixed top-0 left-0 bg-gray-100 nav"
    class:hidden={!menuOpen}
    transition:fly>

    <button
      class="fixed right-0 px-4 py-2 m-2 border rounded shadow pointer"
      on:click={() => (menuOpen = !menuOpen)}>
      X
    </button>
    <div class="flex w-screen h-screen nav__content">
      <div class="m-auto">
        <a
          href="/"
          on:click={() => (menuOpen = !menuOpen)}
          class="block p-4 md:inline-block hover:bg-white pointer hover:shadow">
          Home
        </a>
        <a
          href="/about"
          on:click={() => (menuOpen = !menuOpen)}
          class="block p-4 md:inline-block hover:bg-white pointer hover:shadow">
          About
        </a>
        <a
          href="/auth/signup"
          on:click={() => (menuOpen = !menuOpen)}
          class="block p-4 md:inline-block hover:bg-white pointer hover:shadow">
          Sign up
        </a>
        <a
          href="/login"
          on:click={() => (menuOpen = !menuOpen)}
          class="block p-4 md:inline-block hover:bg-white pointer hover:shadow">
          Login
        </a>
      </div>
    </div>
  </div>
{/if}
