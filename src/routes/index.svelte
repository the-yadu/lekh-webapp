<script context="module">
  import { api } from "../helpers/axios";
  export async function preload() {
    try {
      const { data } = await api.get("/articles?_limit=3&_sort=createdAt:DESC");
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
</svelte:head>

<div class="p-4 text-center text-gray-900 bg-gray-100 lg:p-48">
  <h1 class="text-6xl">LEKH.PW</h1>
  <h2 class="text-2xl">
    LEKH is a Hindi word for article
    <br />
    PW can means professional or personal writing
  </h2>
</div>
<div class="p-4 bg-gray-200 md:p-12 lg:p-24 ">
  <p class="container mx-auto text-4xl text-gray-900">
    A clean/minimalist blog
  </p>
</div>

<!-- Sample articles to begin reading -->
{#if articles}
  <div class="p-4 bg-gray-100 md:p-12 lg:p-24 ">
    <h2 class="container mx-auto text-4xl ">Just something to start reading</h2>
    <div class="container mx-auto text-2xl text-gray-900">
      {#each articles as article}
        <a href={`/a/${article.short_id}`} class="block underline ">
          {article.title}
        </a>
      {/each}
    </div>
  </div>
{/if}
