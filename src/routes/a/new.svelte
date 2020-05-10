<script context="module">
  import { api } from "../../helpers/axios";
  // your script goes here
  export async function preload({ params, query }) {
    // the `slug` parameter is available because
    // this file is called [slug].svelte
    const { data } = await api.post("/articles");
    console.log(data);
    this.redirect(301, "/a/" + data.short_id + "/edit?new=true");
  }
</script>

hello
