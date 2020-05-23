<script>
    import { slide } from "svelte/transition";
    import { userStore, themeStore } from "../stores";
    let menuOpen = false;
</script>

<style>
    .menu-icon {
        width: 30px;
        cursor: pointer;
        display: inline-block;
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

<nav class={$themeStore.bgColor}>
    <div class="container flex items-center h-4 px-4 py-8 mx-auto">

        {#if !menuOpen}
            <div class="mr-4 menu-icon" class:hidden={menuOpen} on:click={() => (menuOpen = !menuOpen)}>
                <span class={`bg-gray-900 menu-icon__line menu-icon__line-left`} />
                <span class={`bg-gray-900 menu-icon__line`} />
                <span class={`bg-gray-900 menu-icon__line menu-icon__line-right`} />
            </div>
        {:else}
            <div class={`flex-1 ${$themeStore.bgColor}`} class:hidden={!menuOpen} on:click={() => (menuOpen = !menuOpen)}>

                <a rel="prefetch" href="/" class="px-4 py-2 hover:bg-white hover:shadow">Home</a>
                <a rel="prefetch" href="/about" class="px-4 py-2 hover:bg-white hover:shadow">About</a>
                {#if !$userStore}
                    <a rel="prefetch" href="/auth/signup" class="px-4 py-2 hover:bg-white hover:shadow">Sign up</a>
                    <a rel="prefetch" href="/auth/signin" class="px-4 py-2 hover:bg-white hover:shadow">Login</a>
                {/if}
            </div>

            {#if $userStore}
                <a rel="prefetch" class="px-4 py-2 hover:bg-white hover:shadow " href={`/u/me`}>My Profile</a>
            {/if}
            <a class="px-4 py-2 hover:bg-white hover:shadow" href={`/feedback`}>Feedback</a>

            <button class="px-4 py-2 rounded shadow cursor-pointer" on:click={() => (menuOpen = !menuOpen)}>X</button>
        {/if}
    </div>
</nav>
