<script context="module">
  import { api } from "../helpers/axios";
  export async function preload() {
    const { data } = await api.get("/articles?_limit=3&_sort=createdAt:DESC");
    return { articles: data };
  }
</script>

<script>
  export let articles;
</script>

<svelte:head>
  <title>LEKH: Blog of the minimalist</title>
</svelte:head>

<div class="bg-gray-100 text-gray-900 p-4 text-center lg:p-48">
  <h1 class="text-6xl">LEKH.PW</h1>
  <h2 class="text-2xl">
    LEKH is a Hindi word for article
    <br />
    PW can means professional or personal writing
  </h2>
</div>
<div class="p-4 md:p-12 lg:p-24 bg-teal-100 ">
  <p class="container mx-auto text-teal-900 text-4xl">
    A clean/minimalist blog
  </p>
</div>
<div class="p-4 md:p-12 lg:p-24 bg-purple-100 ">
  <p class="container mx-auto text-purple-900 text-4xl">Easy on eyes to read</p>
</div>
<div class="p-4 md:p-12 lg:p-24 bg-green-100 ">
  <p class="container mx-auto text-green-900 text-4xl">
    Free for everyone forever and also no ads, we pinky promise &hearts;
  </p>
</div>
<!-- Sample articles to begin reading -->
<div class="p-4 md:p-12 lg:p-24 bg-red-100 ">
  <h2 class="text-4xl">Just something to start reading</h2>
  {#if articles.length > 0}
    {#each articles as article}
      <a
        href={`/a/${article.short_id}`}
        class="inline-block underline container mx-auto text-red-900 text-2xl">
        {article.title}
      </a>
    {/each}
  {/if}

</div>
