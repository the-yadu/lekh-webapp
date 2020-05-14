<script context="module">
  import { api } from "../../../helpers";
  import { userStore, themeStore } from "../../../stores";
  import { goto } from "@sapper/app";
  export async function preload({ params, query }) {
    const { data } = await api.get("/articles/?short_id=" + params.short_id);
    return { article: data[0] };
  }
</script>

<script>
  import { onMount } from "svelte";
  export let article;
  let editor;
  let savedStatus = false;

  async function publishIt() {
    if (!article.title || article.title === "") {
      alert("Oops! Title is missing.");
    } else {
      let { data } = await api.put("articles/" + article._id, {
        status: "published"
      });
      goto("/a/" + article.short_id);
    }
  }
  async function saveData() {
    try {
      savedStatus = "Saving...";
      const outputData = await editor.save();

      await api.put("articles/" + article._id, {
        title: article.title,
        json_data: outputData,
        author: $userStore.id
      });
      savedStatus = "Saved";
    } catch (error) {
      savedStatus = "Error in saviing!";
      console.log(error);
    }
  }
  onMount(() => {
    editor = new EditorJS({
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
      ...(article.json_data && { data: article.json_data })
    });
  });
</script>

<svelte:head>
  <!-- <title>{article.title}</title> -->
</svelte:head>
<div class="container p-4 mx-auto">
  {#if savedStatus}
    <p class={`text-sm text-right italic text-gray-500`}>{savedStatus}</p>
  {/if}
  <input
    class={'bg-transparent text-4xl w-full outline-none'}
    contentEditable="true"
    placeholder="Title..."
    onblur={saveData}
    bind:value={article.title} />
  <div id="editorjs" />
  {#if article.status !== 'published'}
    <button class="btn btn-primary" on:click={publishIt}>Publish</button>
  {/if}
  <button class="btn btn-secondry" on:click={saveData}>
    {#if savedStatus === 'Saving...'}{savedStatus}{:else}Save{/if}
  </button>

</div>
