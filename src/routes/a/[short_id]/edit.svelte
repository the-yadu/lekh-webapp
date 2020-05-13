<script context="module">
  import { api, theme } from "../../../helpers";
  import { userStore } from "../../../stores";
  export async function preload({ params, query }) {
    const { data } = await api.get("/articles/?short_id=" + params.short_id);
    return { post: data[0] };
  }
</script>

<script>
  import { onMount } from "svelte";
  export let post;
  let saveData;
  onMount(() => {
    saveData = () => {
      editor
        .save()
        .then(outputData => {
          api.put("articles/" + post._id, {
            title: post.title,
            json_data: outputData,
            author: $userStore.id
          });
        })
        .catch(error => {
          console.log("Saving failed: ", error);
        });
    };
    const editor = new EditorJS({
      // autofocus: true,
      onChange: saveData,
      tools: {
        image: SimpleImage,
        paragraph: {
          config: {
            placeholder: "Tell your story..."
          }
        },
        header: {
          class: Header,
          config: {
            placeholder: "Enter a header",
            levels: [1, 2, 3],
            defaultLevel: 1
          }
        },
        list: List
      },
      ...(post.json_data && { data: post.json_data })
    });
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
      onblur={saveData}
      bind:value={post.title} />
    <div id="editorjs" />

  </div>
</div>
