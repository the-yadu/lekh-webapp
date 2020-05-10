<script context="module">
  import { convertJSOnToHTML, api } from "../../helpers";
  import theme from "../../helpers/theme";
  export async function preload({ params, query }) {
    // the `slug` parameter is available because
    // this file is called [slug].svelte
    const { data } = await api.get(`articles?short_id=${params.short_id}`);
    console.log(data);
    const html = convertJSOnToHTML(data[0].json_data, theme);

    return {
      post: { title: data[0].title, html },
      title: data.title,
      theme: theme
    };
  }
</script>

<script>
  export let post;
  export let theme;
</script>

<style>
  .ce-block__content {
    max-width: inherit;
  }
</style>

<svelte:head>
  <title>{post.title}</title>
</svelte:head>
<div class={theme.page}>
  <div class={theme.container}>
    <h1 class={theme.title}>{post.title}</h1>

    <div class={theme.article}>
      {@html post.html}
    </div>

  </div>
</div>
