<script context="module">
    import { api } from "../helpers/axios";
    import { userStore } from "../stores/user";
    import { themeStore } from "../stores/theme";
    export async function preload() {
        try {
            const { data } = await api.get("/articles", {
                params: {
                    status: "published",
                    _limit: 10,
                    _sort: "createdAt:DESC"
                }
            });
            return { articles: data };
        } catch (error) {
            return { articles: null };
        }
    }
</script>

<script>
    export let articles;
</script>

<svelte:head>
    <title>LEKH: articles without distraction</title>
    <meta name="description" content={'A blog focused on reading and writing without any distraction'} />
    <meta name="keywords" content="blog, minimal blog, content writing" />
    <meta name="robots" content="index, follow" />
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <meta name="language" content="English" />
</svelte:head>

<div class={`p-4 text-center ${$themeStore.textColor} ${$themeStore.bgColor} lg:p-48`}>
    <h1 class="text-6xl">LEKH.PW</h1>
    <h2 class="text-2xl">LEKH is a Hindi word for article</h2>
    <p class="text-2xl">PW can means professional or personal writing</p>
</div>
<div class="container p-4 mx-auto text-center">
    <p class={` ${$themeStore.textColor} mb-8`}>
        A clean and and appealing blogging platform which focuses on reading and writing pleasure. No promotional content, no ads and no branding of any kind.
    </p>
    {#if $userStore}
        <a rel="prefetch" href={`/a/new?author=${$userStore.id}`} class="btn btn-primary">Write your article</a>
    {:else}
        <h6>
            <a rel="prefetch" href="/auth/signin" class="my-8 btn btn-primary">Login and continue writing your articles</a>
        </h6>
        <div class="p-4">OR</div>
        <h6>
            <a rel="prefetch" href="/auth/signup" class="my-8 btn btn-secondry">Sign up and Write your first article</a>
        </h6>
    {/if}
</div>

<!-- Sample articles to begin reading -->
{#if articles}
    <div class="p-4 bg-gray-100 ">
        <!-- <h2 class="container mx-auto text-4xl ">Just something to start reading</h2> -->
        <div class={`container mx-auto text-2xl ${$themeStore.textColor}`}>
            {#each articles as article}
                <a rel="prefetch" href={`/a/${article.short_id}`} class="block p-2 m-2 border-b hover:bg-gray-200 ">{article.title}</a>
            {/each}
        </div>
    </div>
{/if}
