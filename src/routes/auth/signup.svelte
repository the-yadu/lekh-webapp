<script>
  import { api } from "../../helpers";
  import { goto } from "@sapper/app";
  let user = { email: "", password: "" };
  // your script goes here
  async function signup() {
    let response = await api.post("/auth/local/register", {
      username: user.username,
      email: user.email,
      password: user.password
    });

    // Handle success.
    localStorage.setItem("user", JSON.stringify(response.data.user));
    localStorage.setItem("jwt", response.data.jwt);
    goto("/u/" + response.data.user.id);
  }
</script>

<style>
  /* your styles go here */
</style>

<div class="container mx-auto max-w-md text-center">
  <h1 class="text-6xl">Signup</h1>
  <hr />
  <input
    type="text"
    class="border p-2 border-b w-64 m-2 mt-20 rounded"
    placeholder="Email"
    bind:value={user.username} />
  <input
    type="text"
    class="border p-2 border-b w-64 m-2 rounded"
    placeholder="Email"
    bind:value={user.email} />
  <input
    type="password"
    class="border p-2 border-b w-64 m-2 rounded"
    placeholder="Passsword"
    bind:value={user.password} />
  <input
    type="text"
    class="border p-2 border-b w-64 m-2 rounded"
    placeholder="Repeat password"
    bind:value={user.repeatPassword} />
  <br />
  <button
    class="border bg-gray-700 text-gray-100 p-2 w-64 rounded"
    on:click={signup}>
    Signup
  </button>
</div>
