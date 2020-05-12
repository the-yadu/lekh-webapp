<script>
  import { api } from "../../helpers";
  import { userStore } from "../../stores";
  import get from "lodash/get";
  import { goto } from "@sapper/app";
  let user = {
    username: "",
    email: "",
    password: "",
    repeatPassword: ""
  };
  // your script goes here
  async function signup() {
    if (user.password === user.repeatPassword) {
      let response = await api
        .post("/auth/local/register", {
          username: user.username,
          email: user.email,
          password: user.password
        })
        .catch(error => {
          let errorMessage = get(error, "response.data.message[0].messages[0]");
          if (errorMessage.id === "Auth.form.error.email.taken") {
            alert(
              "You are already our user, Please use signin/login to proceed"
            );
            goto("/auth/signin");
          } else {
            alert(errorMessage.message);
          }
        });

      // Handle success.
      localStorage.setItem("user", JSON.stringify(response.data.user));
      localStorage.setItem("jwt", response.data.jwt);
      userStore.update(val => (val = response.data.user));
      goto("/u/" + response.data.user.id);
    } else {
      alert("Password didnt match");
    }
  }
</script>

<style>
  /* your styles go here */
</style>

<div class="container max-w-md mx-auto text-center">
  <h1 class="text-6xl">Signup</h1>
  <hr />
  <input
    type="text"
    class="w-64 p-2 m-2 mt-20 border border-b rounded"
    placeholder="Username"
    bind:value={user.username} />
  <input
    type="text"
    class="w-64 p-2 m-2 border border-b rounded"
    placeholder="Email"
    bind:value={user.email} />
  <input
    type="password"
    class="w-64 p-2 m-2 border border-b rounded"
    placeholder="Passsword"
    bind:value={user.password} />
  <input
    type="password"
    class="w-64 p-2 m-2 border border-b rounded"
    placeholder="Repeat password"
    bind:value={user.repeatPassword} />
  <br />
  <button class="w-64 mb-2 btn btn-primary" on:click={signup}>Signup</button>
  <br />
  <button class="w-64 mb-2 btn btn-secondary" on:click={() => goto('/')}>
    Cancel
  </button>
</div>
