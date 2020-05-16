<script>
  import { api } from "../../helpers";
  import { userStore } from "../../stores";
  import get from "lodash/get";
  import { goto } from "@sapper/app";
  let user = {
    identifier: "",
    password: ""
  };
  // your script goes here
  async function signin() {
    api
      .post("/auth/local", {
        identifier: user.identifier,
        password: user.password
      })
      .then(response => {
        // Handle success.
        localStorage.setItem("user", JSON.stringify(response.data.user));
        localStorage.setItem("jwt", response.data.jwt);
        userStore.update(val => (val = response.data.user));
        goto("/u/me");
      })
      .catch(error => {
        // Handle error.
        let errorMessage = get(error, "response.data.message[0].messages[0]");
        alert(errorMessage.message);
        console.log("An error occurred:", error);
      });
  }
</script>

<style>
  /* your styles go here */
</style>

<div class="container max-w-md mx-auto text-center">
  <h1 class="text-6xl">Signin</h1>
  <hr />
  <input
    type="text"
    class="w-64 p-2 m-2 mt-20 border border-b rounded"
    placeholder="Username/Email"
    bind:value={user.identifier} />
  <input
    type="password"
    class="w-64 p-2 m-2 border border-b rounded"
    placeholder="Passsword"
    bind:value={user.password} />
  <br />
  <button class="w-64 mb-2 btn btn-primary" on:click={signin}>Signin</button>
  <br />
  <button class="w-64 mb-2 btn btn-secondary" on:click={() => goto('/')}>
    Cancel
  </button>
</div>
