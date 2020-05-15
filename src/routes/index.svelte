<script context="module">
  import { api } from "../helpers/axios";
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
      console.log(error);
      return { articles: null };
    }
  }
</script>

<script>
  export let articles;
</script>

<svelte:head>
  <title>LEKH: articles without distraction</title>
</svelte:head>

<div
  class={`p-4 text-center ${$themeStore.textColor} ${$themeStore.bgColor} lg:p-48`}>
  <h1 class="text-6xl">LEKH.PW</h1>
  <h2 class="text-2xl">LEKH is a Hindi word for article</h2>
  <p class="text-2xl">PW can means professional or personal writing</p>
</div>
<div class="p-4 bg-gray-200 ">
  <p class={`container mx-auto ${$themeStore.textColor}`}>
    A clean and and appealing blogging platform which focuses on reading and
    writing pleasure. No promotional content, no ads and no branding of any
    kind.
  </p>
</div>

<!-- Sample articles to begin reading -->
{#if articles}
  <div class="p-4 bg-gray-100 ">
    <!-- <h2 class="container mx-auto text-4xl ">Just something to start reading</h2> -->
    <div class={`container mx-auto text-2xl ${$themeStore.textColor}`}>
      {#each articles as article}
        <a href={`/a/${article.short_id}`} class="block underline ">
          {article.title}
        </a>
      {/each}
    </div>
  </div>
{/if}
