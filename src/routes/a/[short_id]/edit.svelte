<script context="module">
    import { goto } from "@sapper/app";
    import get from "lodash/get";

    import { api } from "../../../helpers";
    import { userStore, themeStore } from "../../../stores";

    export async function preload({ params, query }) {
        const { data } = await api.get("/articles/?short_id=" + params.short_id);
        return { article: data[0] };
    }
</script>

<script>
    import { onMount, onDestroy } from "svelte";
    export let article;
    let editor;
    let savedStatus = false;
    let timer;

    // TODO: Remove me once editorjs code fixes the issue of stripping the tags
    function fixCodeBlocks(blocks) {
        let codeBlockIndex = 0;
        const els = document.getElementsByClassName("ce-code__textarea") || [];
        blocks.map(x => {
            if (x.type === "code") {
                x.data.code = els[codeBlockIndex++].value;
            }
            return x;
        });
        return blocks;
    }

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
    function saveData() {
        try {
            clearTimeout(timer);
            timer = setTimeout(async () => {
                savedStatus = "Saving...";
                const outputData = await editor.save();

                // TODO: Remove this once the editor/code plugin has fixed strip html tags issue
                outputData.blocks = fixCodeBlocks(outputData.blocks);

                await api.put("articles/" + article._id, {
                    title: article.title,
                    json_data: outputData,
                    author: $userStore._id
                });
                savedStatus = "Saved";
            }, 1000);
        } catch (error) {
            savedStatus = "Error in saviing!";
        }
    }
    onMount(() => {
        userStore.subscribe(val => {
            if (val) {
                if (get(article, "author._id") !== get(val, "_id")) {
                    alert("This article does not belongs to you");
                    goto("/");
                } else {
                    initEditorJs();
                }
            } else {
                alert("Looks like you have been logged out, No problem, just log back in :)");
                goto("/auth/signin");
            }
        });
    });

    function initEditorJs() {
        editor = new EditorJS({
            // autofocus: true,
            onChange: saveData,
            tools: {
                inlineCode: {
                    class: InlineCode,
                    shortcut: "CMD+SHIFT+M"
                },
                quote: {
                    class: Quote,
                    inlineToolbar: true,
                    shortcut: "CMD+SHIFT+O",
                    config: {
                        quotePlaceholder: "Enter a quote",
                        captionPlaceholder: "Quote's author"
                    }
                },
                Marker: {
                    class: Marker,
                    shortcut: "CMD+SHIFT+M"
                },
                code: CodeTool,
                embed: {
                    class: Embed,
                    inlineToolbar: true
                },
                list: List,
                image: {
                    class: ImageTool,
                    shortcut: "CMD+SHIFT+I",
                    config: {
                        uploader: {
                            /**
                             * Upload file to the server and return an uploaded image data
                             * @param {File} file - file selected from the device or pasted by drag-n-drop
                             * @return {Promise.<{success, file: {url}}>}
                             */
                            async uploadByFile(file) {
                                // your own uploading logic here
                                let formData = new FormData();
                                formData.append("files", file);

                                const { data } = await api.post("upload", formData, {
                                    headers: { "Content-Type": "multipart/form-data" }
                                });
                                return {
                                    success: 1,
                                    file: { url: data[0].url }
                                };
                            },

                            /**
                             * Send URL-string to the server. Backend should load image by this URL and return an uploaded image data
                             * @param {string} url - pasted image URL
                             * @return {Promise.<{success, file: {url}}>}
                             */
                            async uploadByUrl(url) {
                                return { success: 1, file: { url } };
                            }
                        }
                    }
                },
                paragraph: {
                    config: {
                        placeholder: "Tell your story..."
                    }
                },
                header: {
                    class: Header,
                    shortcut: "CMD+SHIFT+H",
                    config: {
                        levels: [2, 3],
                        defaultLevel: 2
                    }
                }
            },
            ...(article.json_data && { data: article.json_data })
        });
    }
    onDestroy(() => {
        clearTimeout(timer);
    });
</script>

<svelte:head>
    <title>"New article"</title>
</svelte:head>
<div class="container max-w-3xl p-4 mx-auto">
    {#if savedStatus}
        <p class={`text-sm text-right italic text-gray-500`}>{savedStatus}</p>
    {/if}
    <input
        class={'bg-transparent text-5xl w-full outline-none mb-8'}
        contentEditable="true"
        placeholder="Title..."
        onblur={saveData}
        bind:value={article.title} />
    <div id="editorjs" />
    {#if article.status !== 'published'}
        <button class="btn btn-primary" on:click={publishIt}>
            <i class="icofont-learn" />
            Publish
        </button>
    {/if}
    <button class="btn btn-secondry" on:click={saveData}>
        <i class="icofont-save" />
        {#if savedStatus === 'Saving...'}{savedStatus}{:else}Save Draft{/if}
    </button>
    <a rel="prefetch" class="btn btn-secondry" href={`/a/${article.short_id}`}>
        <i class="icofont-play" />
        Preview
    </a>

</div>
