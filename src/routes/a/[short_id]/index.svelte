<script context="module">
  import { convertJSOnToHTML, api } from "../../../helpers";
  import { themeStore } from "../../../stores";
  import get from "lodash/get";
  export async function preload({ params, query }) {
    // the `slug` parameter is available because
    // this file is called [slug].svelte
    const { data } = await api.get(`articles?short_id=${params.short_id}`);
    const html = convertJSOnToHTML(get(data, "[0].json_data"));

    return {
      article: {
        title: get(data, "[0].title"),
        html,
        author: get(data, "[0].author")
      },
      title: data.title
    };
  }
</script>

<script>
  export let article;
  console.log(article);
</script>

<svelte:head>
  <title>{article.title}</title>
  <meta name="title" content={article.title} />
  <meta
    name="description"
    content={article.html.replace(/(<([^>]+)>)/gi, '')} />
  <meta name="keywords" content="blog, minimal blog, content writing" />
  <meta name="robots" content="index, follow" />
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
  <meta name="language" content="English" />

</svelte:head>

<div class={`container max-w-3xl mx-auto p-4 ${$themeStore.pageWidth}`}>
  <h1 class="mb-4 text-5xl">{article.title}</h1>
  <em class="text-gray-500">-- by {article.author.name}</em>
  <article>
    {@html article.html}
  </article>

</div>
