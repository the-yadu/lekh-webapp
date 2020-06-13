<script>
    import Headroom from "svelte-headroom";
    import get from "lodash/get";
    import { slide } from "svelte/transition";
    import { userStore, themeStore } from "../stores";
    let openSearchWindow = false;

    let timer;
    let promise;

    async function getSearchResults(query) {
        let trimmedQuery = query.trim();
        if (trimmedQuery === "") {
            openSearchWindow = false;
        } else {
            openSearchWindow = true;
            let res = await fetch(`${process.env.SAPPER_APP_SEARRCH_URL}/.netlify/functions/search?search=${trimmedQuery}`);
            let result = res.json();
            if (res.ok) {
                return result;
            } else {
                throw new Error(result);
            }
        }
    }

    const debounce = v => {
        clearTimeout(timer);
        timer = setTimeout(async () => {
            promise = getSearchResults(v);
        }, 750);
    };
</script>

<Headroom offset={50}>
    <nav class={$themeStore.bgColor}>
        <div class="container flex items-center mx-auto">
            <a rel="prefetch" href="/" class="inline-block p-4">Home</a>
            <div class="flex-auto">
                <input
                    type="search"
                    class={`w-full p-4 ${$themeStore.bgColor} border-b outline-none`}
                    placeholder="search any article..."
                    on:keyup={({ target: { value } }) => debounce(value)}
                    on:blur={() => setTimeout(() => (openSearchWindow = false), 100)}
                    on:focus={() => (openSearchWindow = true)} />
                {#if openSearchWindow}
                    {#await promise}
                        <p class="absolute p-4 italic ">Searching...</p>
                    {:then results}
                        {#if results}
                            <ul class="absolute max-w-xl bg-white border shadow-lg">
                                {#each results as result}
                                    {#if get(result, 'title')}
                                        <li class="hover:bg-gray-200">
                                            <a class="inline-block w-full p-4" href={result.from.join('/')}>{result.title}</a>
                                        </li>
                                    {/if}
                                {/each}
                            </ul>
                        {/if}
                    {:catch error}
                        {console.log(error)}
                        <p class="absolute p-4 text-red-500">Oops! something went wrong</p>
                    {/await}
                {/if}
            </div>

            {#if !$userStore}
                <a rel="prefetch" href="/auth/signup" class="inline-block p-4">Sign up</a>
                <a rel="prefetch" href="/auth/signin" class="inline-block p-4">Login</a>
            {/if}
            {#if $userStore}
                <a rel="prefetch" class="inline-block p-4 " href={`/u/me`}>My Profile</a>
            {/if}
        </div>
    </nav>
</Headroom>
