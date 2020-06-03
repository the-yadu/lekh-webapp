<script context="module">
    import { api } from "../../helpers/axios";
    // your script goes here
    export async function preload({ params, query }) {
        try {
            // the `slug` parameter is available because
            // this file is called [slug].svelte
            if (query.author) {
                const { data } = await api.post("/articles", { author: query.author });
                this.redirect(301, "/a/" + data.short_id + "/edit?new=true");
            } else {
                // If author is not present then redirect to user page
                this.redirect(301, "/u/me");
            }
        } catch (error) {
            this.redirect(301, "/");
        }
    }
</script>
