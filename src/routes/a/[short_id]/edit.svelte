<script context="module">
  import { api } from "../../../helpers/axios";
  export async function preload({ params, query }) {
    const { data } = await api.get("/articles/?short_id=" + params.short_id);
    return { post: data[0] };
  }
</script>

<script>
  import { onMount } from "svelte";
  import theme from "../../../helpers/theme.js";
  export let post;
  console.log("POST", post);

  onMount(() => {
    const editor = new EditorJS({
      autofocus: true,
      tools: {
        image: SimpleImage,
        header: {
          class: Header,
          config: {
            placeholder: "Enter a header",
            levels: [1, 2, 3],
            defaultLevel: 3
          }
        },
        list: List
      },
      ...(post.json_data && { data: post.json_data })
    });

    setInterval(function() {
      editor
        .save()
        .then(outputData => {
          // TODO: fix author and title
          api.put("articles/" + post._id, {
            title: post.title,
            json_data: outputData,
            author: "hum h bro"
          });
        })
        .catch(error => {
          console.log("Saving failed: ", error);
        });
    }, 10000);
  });
</script>

<style>
  .ce-block__content {
    max-width: inherit;
  }
</style>

<svelte:head>
  <!-- <title>{post.title}</title> -->
</svelte:head>
<div class={theme.page}>
  <div class={theme.container}>
    <input
      class={(theme.title = ' bg-transparent text-6xl w-full outline-none')}
      contentEditable="true"
      placeholder="Title..."
      bind:value={post.title} />

    <div class={theme.article} id="editorjs" />

  </div>
</div>
