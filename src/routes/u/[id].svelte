<script>
  import { api } from "../../helpers";
  import { userStore } from "../../stores";

  // retriving the drafts
  let drafts = [];
  let publishedArticles = [];
  async function getArticles(status) {
    const { data } = await api.get("/articles/", {
      params: { status, author: $userStore.id }
    });
    if (status === "draft") {
      drafts = data;
    } else {
      publishedArticles = data;
    }
  }
  userStore.subscribe(val => {
    if (val) {
      getArticles("draft");
      getArticles("published");
    }
  });
</script>

<style>
  /* your styles go here */
</style>

<div class="container mx-auto">
  {#if $userStore}
    <h1>Welcome {$userStore.username}</h1>
    <a class="" href="/a/new">
      <i class="icofont-pencil-alt-1" />
      Write a new article
    </a>
    <br />
    <br />
    <br />
    <div class="flex">
      <div class="flex-1 p-4 m-4 text-lg bg-gray-200 border rounded">
        Drafts
        <ol>
          {#each drafts as draft}
            <a href={`/a/${draft.short_id}/edit`}>
              <i class="icofont-pencil-alt-1" />
              {draft.title}
            </a>
          {/each}
        </ol>
      </div>
      <div class="flex-1 p-4 m-4 text-lg bg-gray-200 border rounded">
        Published
        <ol>
          {#each publishedArticles as article}
            <a href={`/a/${article.short_id}/edit`}>
              <i class="icofont-pencil-alt-1" />
              {article.title}
            </a>
          {/each}
        </ol>
      </div>

    </div>
  {:else}
    <h1>You are signed out...</h1>
    <a class="" href="/auth/signup">
      <i class="icofont-pencil-alt-1" />
      Signup
    </a>
  {/if}

</div>
