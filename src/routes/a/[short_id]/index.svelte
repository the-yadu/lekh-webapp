<script context="module">
  import { convertJSOnToHTML, api } from "../../../helpers";
  import { themeStore } from "../../../stores";
  export async function preload({ params, query }) {
    // the `slug` parameter is available because
    // this file is called [slug].svelte
    const { data } = await api.get(`articles?short_id=${params.short_id}`);

    const html = convertJSOnToHTML(data[0].json_data);

    return {
      post: { title: data[0].title, html },
      title: data.title
    };
  }
</script>

<script>
  export let post;
</script>

<style>
  .ce-block__content {
    max-width: inherit;
  }
</style>

<svelte:head>
  <title>{post.title}</title>
</svelte:head>

<div class={`container mx-auto p-4 ${$themeStore.pageWidth}`}>
  <h1>{post.title}</h1>

  <div>
    {@html post.html}
  </div>

</div>
