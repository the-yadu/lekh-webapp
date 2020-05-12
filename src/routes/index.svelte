<script context="module">
  import { api } from "../helpers/axios";
  export async function preload() {
    try {
      const { data } = await api.get("/articles?_limit=3&_sort=createdAt:DESC");
      console.log(data);
      return { articles: data };
    } catch (error) {
      console.log(error.res);
      return { articles: null };
    }
  }
</script>

<script>
  export let articles;
</script>

<svelte:head>
  <title>LEKH: Blog of the minimalist</title>
</svelte:head>

<div class="p-4 text-center text-gray-900 bg-gray-100 lg:p-48">
  <h1 class="text-6xl">LEKH.PW</h1>
  <h2 class="text-2xl">
    LEKH is a Hindi word for article
    <br />
    PW can means professional or personal writing
  </h2>
</div>
<div class="p-4 bg-teal-100 md:p-12 lg:p-24 ">
  <p class="container mx-auto text-4xl text-teal-900">
    A clean/minimalist blog
  </p>
</div>
<div class="p-4 bg-purple-100 md:p-12 lg:p-24 ">
  <p class="container mx-auto text-4xl text-purple-900">Easy on eyes to read</p>
</div>
<div class="p-4 bg-green-100 md:p-12 lg:p-24 ">
  <p class="container mx-auto text-4xl text-green-900">
    Free for everyone forever and also no ads, we pinky promise &hearts;
  </p>
</div>
<!-- Sample articles to begin reading -->
{#if articles}
  <div class="p-4 bg-red-100 md:p-12 lg:p-24 ">
    <h2 class="text-4xl">Just something to start reading</h2>
    {#each articles as article}
      <a
        href={`/a/${article.short_id}`}
        class="container inline-block mx-auto text-2xl text-red-900 underline">
        {article.title}
      </a>
    {/each}

  </div>
{/if}
