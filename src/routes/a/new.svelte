<script context="module">
  import { api } from "../../helpers/axios";
  // your script goes here
  export async function preload({ params, query }) {
    // the `slug` parameter is available because
    // this file is called [slug].svelte
    if (query.author) {
      const { data } = await api.post("/articles", { author: query.author });
      this.redirect(301, "/a/" + data.short_id + "/edit?new=true");
    } else {
      alert("Can not create new article");
      this.redirect(301, "/");
    }
  }
</script>
