<script>
    import Nav from "../components/Nav.svelte";
    import GoogleAnalytics from "sapper-google-analytics/GoogleAnalytics.svelte";
    import { stores } from "@sapper/app";
    import { themeStore } from "../stores";

    export let segment;
</script>

<Nav {segment} />

<main class={`min-h-screen mt-10 ${$themeStore.bgColor} ${$themeStore.textColor}`}>
    <slot />
</main>
{#if process.env.SAPPER_APP_TRACKING_ID !== 'test'}
    <GoogleAnalytics {stores} id={process.env.SAPPER_APP_TRACKING_ID} />
{/if}
