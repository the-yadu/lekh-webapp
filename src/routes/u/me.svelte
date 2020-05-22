<script>
    import { api } from "../../helpers";
    import { userStore, themeStore } from "../../stores";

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

    function signout() {
        localStorage.clear();
        document.location = "/";
    }
</script>

<style>
    /* your styles go here */
</style>

<div class="container mx-auto">
    {#if $userStore}
        <h1 class="mb-2">
            <i class="icofont-ui-user" />
            Welcome {$userStore.name}
        </h1>
        <hr />
        <h2>Profile</h2>
        <div class={`p-4 m-2 text-lg ${$themeStore.sectionBgColor} ${$themeStore.sectionTextColor} border rounded`}>
            <a rel="prefetch" class="" href={`/a/new?author=${$userStore.id}`}>
                <i class="icofont-pencil-alt-1" />
                Write a new article
            </a>
        </div>
        <hr />
        <h2>My articles</h2>
        <div class="flex">
            <div class={`p-4 m-2 text-lg w-1/2 md:w-full ${$themeStore.sectionBgColor} ${$themeStore.sectionTextColor} border rounded`}>
                Drafts
                <ol class="ml-4 list-decimal">
                    {#each drafts as draft}
                        <li>
                            <a rel="prefetch" href={`/a/${draft.short_id}/edit`}>
                                <i class="icofont-pencil-alt-1" />
                                {draft.title}
                            </a>
                        </li>
                    {/each}
                </ol>
            </div>
            <div class={`p-4 m-2 text-lg w-1/2 md:w-full ${$themeStore.sectionBgColor} ${$themeStore.sectionTextColor} border rounded`}>
                Published
                <ol class="ml-4 list-decimal">
                    {#each publishedArticles as article}
                        <li>
                            <a rel="prefetch" href={`/a/${article.short_id}/edit`}>
                                <i class="icofont-pencil-alt-1" />
                                {article.title}
                            </a>
                        </li>
                    {/each}
                </ol>
            </div>

        </div>
        <button class="btn btn-primary" on:click={signout}>Signout / Logout</button>
    {:else}
        <h1>You are signed out...</h1>
        <a rel="prefetch" class="" href="/auth/signup">
            <i class="icofont-pencil-alt-1" />
            Signup
        </a>
    {/if}

</div>
