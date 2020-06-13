<script context="module">
    import get from "lodash/get";
    import keyword_extractor from "keyword-extractor";
    import { convertJSOnToHTML, api } from "../../../helpers";
    import { themeStore } from "../../../stores";
    export async function preload({ params, query }) {
        // the `slug` parameter is available because
        // this file is called [slug].svelte
        const { data } = await api.get(`articles?short_id=${params.short_id}`);
        const html = convertJSOnToHTML(get(data, "[0].json_data"));
        const content = html.replace(/(<([^>]+)>)/gi, " ");

        return {
            article: {
                title: get(data, "[0].title"),
                html,
                content,
                keywords: keyword_extractor.extract(content, {
                    language: "english",
                    remove_digits: true,
                    return_changed_case: true,
                    remove_duplicates: false
                }),
                author: get(data, "[0].author")
            },
            title: data.title
        };
    }
</script>

<script>
    import { onMount } from "svelte";
    export let article;
    function highlight() {
        document.querySelectorAll("pre code").forEach(block => {
            hljs.highlightBlock(block);
        });
    }
</script>

<svelte:head>
    <title>{article.title}</title>
    <meta name="title" content={article.title} />
    <meta name="description" content={article.content} />
    <meta name="keywords" content={article.keywords.join(', ')} />
    <meta name="robots" content="index, follow" />
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <meta name="language" content="English" />
    <meta name="author" content={article.author.name} />

    <!-- Hilightjs -->
    <link rel="stylesheet" href="//cdn.jsdelivr.net/gh/highlightjs/cdn-release@10.0.3/build/styles/atom-one-dark.min.css" />
    <script src="//cdn.jsdelivr.net/gh/highlightjs/cdn-release@10.0.3/build/highlight.min.js" on:load={highlight}>

    </script>
    <!-- TODO: Understand and implement preload -->
    <!-- Hilightjs -->

    <!-- <link rel="preload" as="style" href="//cdn.jsdelivr.net/gh/highlightjs/cdn-release@10.0.3/build/styles/atom-one-dark.min.css" />
    <link rel="preload" as="script" href="//cdn.jsdelivr.net/gh/highlightjs/cdn-release@10.0.3/build/highlight.min.js" on:load={init} /> -->

</svelte:head>
<div class={`container max-w-3xl mx-auto p-4 ${$themeStore.pageWidth}`}>
    <h1 class="mb-4 text-5xl">{article.title}</h1>
    <em class="text-gray-500">-- by {article.author.name}</em>
    <article>
        {@html article.html}
    </article>

</div>
