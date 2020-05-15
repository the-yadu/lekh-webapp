<script context="module">
  import { convertJSOnToHTML, api } from "../../../helpers";
  import { themeStore } from "../../../stores";
  export async function preload({ params, query }) {
    // the `slug` parameter is available because
    // this file is called [slug].svelte
    const { data } = await api.get(`articles?short_id=${params.short_id}`);

    const html = convertJSOnToHTML(data[0].json_data);

    console.log(data[0].json_data.blocks[5]);
    return {
      article: { title: data[0].title, html },
      title: data.title
    };
  }
</script>

<script>
  export let article;
</script>

<svelte:head>
  <title>{article.title}</title>
</svelte:head>

<div class={`container mx-auto p-4 ${$themeStore.pageWidth}`}>
  <h1 class="mb-4 text-5xl">{article.title}</h1>

  <div>
    {@html article.html}
  </div>

</div>
