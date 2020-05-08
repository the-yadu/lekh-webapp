<script context="module">
  import { convertJSOnToHTML } from "../../helpers";
  export async function preload({ params, query }) {
    const theme = {
      page: "bg-gray-900 h-screen",
      container: "container mx-auto text-gray-500 max-w-4xl",
      title: "text-6xl mb-4",
      article: {
        h2: "text-2xl mb-4",
        paragraph: "italic mb-4"
      }
    };
    // the `slug` parameter is available because
    // this file is called [slug].svelte
    const res = await this.fetch(`a/${params.slug}.json`);
    const data = await res.json();

    const html = convertJSOnToHTML(data.data, theme);
    if (res.status === 200) {
      return {
        post: { title: data.title, html },
        title: data.title,
        theme: theme
      };
    } else {
      this.error(res.status, data.message);
    }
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
