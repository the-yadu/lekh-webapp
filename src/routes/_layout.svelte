<script>
    import Nav from "../components/Nav.svelte";
    import GoogleAnalytics from "sapper-google-analytics/GoogleAnalytics.svelte";
    import { stores } from "@sapper/app";
    import { themeStore } from "../stores";
    import { derived } from "svelte/store";
    const { preloading } = stores();
    const delayedPreloading = derived(preloading, (currentPreloading, set) => {
        setTimeout(() => set(currentPreloading), 250);
    });
    export let segment;
</script>

<Nav {segment} />

<main class={`min-h-screen mt-12 ${$themeStore.bgColor} ${$themeStore.textColor}`}>

    {#if $preloading && $delayedPreloading}
        <div class="fixed top-0 left-0 w-full text-4xl text-center bg-gray-100">Loading...</div>
    {/if}
    <slot />
</main>
{#if process.env.SAPPER_APP_TRACKING_ID !== 'test'}
    <GoogleAnalytics {stores} id={process.env.SAPPER_APP_TRACKING_ID} />
{/if}
